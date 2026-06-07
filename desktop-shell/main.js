const { app, BrowserWindow, shell } = require("electron");
const { fork } = require("child_process");
const http = require("http");
const net = require("net");
const path = require("path");
const fs = require("fs");

// ----------------------------------------------------------------------------
// Bundled Next.js standalone server
// ----------------------------------------------------------------------------
// The server bundle can live in a few places depending on how the app is run:
//   - dev (npm start):           <appDir>/server
//   - portable build:            <resources>/server  (sibling of resources/app)
// Probe the known locations and use whichever actually contains server.js.
function resolveServerRoot() {
	const candidates = [
		path.join(process.resourcesPath || "", "server"),
		path.join(__dirname, "server"),
		path.join(__dirname, "..", "server"),
	];
	for (const candidate of candidates) {
		if (fs.existsSync(path.join(candidate, "apps", "web", "server.js"))) {
			return candidate;
		}
	}
	return candidates[0];
}

const SERVER_ROOT = resolveServerRoot();
const SERVER_ENTRY = path.join(SERVER_ROOT, "apps", "web", "server.js");

let serverProcess = null;
let serverOrigin = null;
let mainWindow = null;

function getFreePort() {
	return new Promise((resolve, reject) => {
		const srv = net.createServer();
		srv.unref();
		srv.on("error", reject);
		srv.listen(0, "127.0.0.1", () => {
			const { port } = srv.address();
			srv.close(() => resolve(port));
		});
	});
}

function startServer(port) {
	return new Promise((resolve, reject) => {
		// Run server.js as plain Node using Electron's bundled Node runtime.
		serverProcess = fork(SERVER_ENTRY, [], {
			cwd: path.join(SERVER_ROOT, "apps", "web"),
			env: {
				...process.env,
				ELECTRON_RUN_AS_NODE: "1",
				NODE_ENV: "production",
				PORT: String(port),
				HOSTNAME: "127.0.0.1",
			},
			stdio: ["ignore", "pipe", "pipe", "ipc"],
		});

		serverProcess.stdout?.on("data", (d) => process.stdout.write(`[server] ${d}`));
		serverProcess.stderr?.on("data", (d) => process.stderr.write(`[server] ${d}`));
		serverProcess.on("error", reject);
		serverProcess.on("exit", (code) => {
			if (code && code !== 0) {
				console.error(`[opencut] server exited with code ${code}`);
			}
			serverProcess = null;
		});

		resolve();
	});
}

// Poll the server until it answers, so the window never shows a connection error.
function waitForServer(origin, { tries = 120, intervalMs = 500 } = {}) {
	return new Promise((resolve) => {
		let attempt = 0;
		const ping = () => {
			attempt += 1;
			const req = http.get(origin, (res) => {
				res.destroy();
				resolve(true);
			});
			req.on("error", () => {
				if (attempt >= tries) resolve(false);
				else setTimeout(ping, intervalMs);
			});
			req.setTimeout(2000, () => req.destroy());
		};
		ping();
	});
}

function createWindow() {
	mainWindow = new BrowserWindow({
		width: 1440,
		height: 900,
		minWidth: 1024,
		minHeight: 640,
		title: "OpenCut",
		backgroundColor: "#0f0f0f",
		autoHideMenuBar: true,
		show: false,
		webPreferences: {
			contextIsolation: true,
			nodeIntegration: false,
		},
	});

	mainWindow.setMenuBarVisibility(false);

	// External links open in the system browser, not inside the app window.
	mainWindow.webContents.setWindowOpenHandler(({ url }) => {
		if (serverOrigin && url.startsWith(serverOrigin)) {
			return { action: "allow" };
		}
		shell.openExternal(url);
		return { action: "deny" };
	});

	mainWindow.once("ready-to-show", () => mainWindow.show());
	mainWindow.loadURL(`${serverOrigin}/projects`);

	mainWindow.on("closed", () => {
		mainWindow = null;
	});
}

async function bootstrap() {
	const port = await getFreePort();
	serverOrigin = `http://127.0.0.1:${port}`;

	await startServer(port);
	const up = await waitForServer(serverOrigin);
	if (!up) {
		console.error(`[opencut] bundled server at ${serverOrigin} did not start in time.`);
	}
	createWindow();
}

app.whenReady().then(bootstrap);

app.on("activate", () => {
	if (BrowserWindow.getAllWindows().length === 0 && serverOrigin) {
		createWindow();
	}
});

function stopServer() {
	if (serverProcess) {
		try {
			serverProcess.kill();
		} catch {
			// already gone
		}
		serverProcess = null;
	}
}

app.on("window-all-closed", () => {
	stopServer();
	if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", stopServer);
app.on("will-quit", stopServer);
