<div align="center">

# OpenCut 中文桌面版（Windows）

**一款免费、开源、无水印、不上传数据的视频编辑器 —— 现已完整汉化，封装为 Windows 免安装桌面应用。**

无水印 · 无订阅 · 不追踪 · 数据全程留在你自己电脑上

![落地页](docs/screenshots/landing.png)

</div>

---

## 📖 这是什么

[OpenCut](https://github.com/opencut-app/opencut-classic) 是一款开源的网页视频编辑器，定位是"剪映 / CapCut 的开源替代品"。本项目在它的基础上做了三件事：

1. **完整简体中文本地化** —— 把整个编辑器界面、所有页面、对话框、菜单、提示全部翻译成中文；
2. **修复了上游无法生产构建的若干报错** —— 让它能被正常打包；
3. **用 Electron 封装成 Windows 免安装桌面版** —— 内置生产服务器，双击 `OpenCut.exe` 即用，不依赖浏览器、不需要联网、不需要装任何环境。

和剪映最大的不同：**它不往你的视频上贴水印，不把功能锁进会员墙，不追踪你的编辑行为，也不会把你的素材上传到任何服务器** —— 所有项目数据都保存在本地。

---

## 🖼️ 软件截图

**编辑器主界面**（多轨时间轴 · 实时预览 · 属性面板，全中文）

![编辑器界面](docs/screenshots/editor.png)

**正在剪辑**（素材已拖到时间轴，预览窗实时渲染，右侧可调位置/缩放/旋转/关键帧）

![剪辑中](docs/screenshots/editing.png)

**导出**（MP4 / WebM，多档画质，无水印）

![导出](docs/screenshots/export.png)

---

## ✨ 核心功能

| 功能 | 说明 |
|---|---|
| 🎬 **多轨时间轴** | 视频/图片/音频多轨道叠放，**精确到帧**的剪辑（分割、复制、删除、波纹编辑、吸附对齐） |
| 👁️ **实时预览** | 编辑即时渲染，所见即所得；支持适应/填充、全屏 |
| 🎞️ **关键帧动画** | 位置、缩放、旋转、不透明度等属性均可打关键帧做动画 |
| 🎭 **蒙版** | 形状蒙版、羽化、描边 |
| 🔤 **文字** | 添加文字，字体/字号/颜色/背景可调 |
| 🧩 **贴纸** | 内置贴纸库（图标、国旗、形状等） |
| ⚡ **变速** | 调整片段速度，可选是否保持音调 |
| 🔊 **音频** | 音量调节、音量曲线、波形显示；内置 **Freesound 在线音效库**（需联网） |
| 💬 **AI 字幕** | 基于本地 Whisper 模型自动转录生成字幕，可选语言，**不上传音频** |
| 📤 **导出** | MP4(H.264) / WebM(VP9)，低/中/高/极高四档画质，可选是否含音频，**无水印** |
| 🔖 **书签 / 多场景** | 时间轴书签、撤销/重做、键盘快捷键 |

---

## ✅ 功能完成度（实话实说）

上游 OpenCut 仍在快速开发中，部分功能尚未完成。以实测为准：

- ✅ **已实现并验证**：导入素材 → 多轨时间轴 → 实时预览 → 关键帧/属性调节 → **导出无水印 MP4**，全链路打通。
- ⚠️ **占位待开发**：**转场（Transitions）** 和 **调节（Adjustment）** 面板目前显示"即将推出"，为空；**特效（Effects）** 目前仅 **"模糊"** 一项。
- 📌 适合：**多轨剪辑 + 字幕 + 导出** 的基础到中级需求；暂不适合追求"一键转场/滤镜/海量模板"的玩法。

> 一句话：**剪辑内核扎实可用，花活儿还在路上。** 定位为"能用的早期 Beta"。

---

## 📥 下载与使用

1. 到本仓库 **[Releases](../../releases)** 下载 `OpenCut-win-x64.zip`（约 170 MB）
2. **解压**到任意目录（如 `D:\OpenCut`）
3. 双击 **`OpenCut.exe`** 运行

> 首次运行 Windows SmartScreen 可能提示"未知发布者"（因为这个 exe 未做代码签名）—— 点 **"更多信息 → 仍要运行"** 即可。

完全自包含：**无需安装 Node、无需联网、无需任何额外依赖**，绿色版双击即用。

---

## 🚀 快速上手

![项目页](docs/screenshots/projects.png)

1. 打开后点 **"新建项目"** 进入编辑器
2. 点左上 **"导入"** 或把视频/图片/音频**拖进左侧素材区**
3. 在素材缩略图上点 **蓝色 "+"**，或把它**拖到下方时间轴**
4. 把播放头移到片段上 → **预览窗就会显示画面**
5. 右侧面板调位置/缩放/关键帧；底部时间轴做剪辑
6. 点右上角 **"导出"**，选格式画质 → 出片

> 💡 **预览是黑的？** 那是因为素材只导入到素材库、还没放到时间轴上 —— 预览窗显示的是"时间轴在播放头处的画面"。把素材加到轨道、并让播放头停在片段上方即可。

---

## 🔒 隐私与安全

- 所有项目、素材、剪辑数据**仅保存在本地浏览器存储（IndexedDB / OPFS）中**，不上传任何服务器。
- AI 字幕在**本地**完成转录，音频不外传。
- 仅"在线音效库"功能会在你主动搜索时联网访问 Freesound。

---

## 🛠️ 从源码构建

需要 [Bun](https://bun.sh) 与 [Node.js](https://nodejs.org)。

```bash
# 1. 安装依赖（.npmrc 已设为 node-linker=hoisted，确保 standalone 能被 node 运行）
cd classic
bun install

# 2. 生产构建（产出 .next/standalone 自带服务器）
cd apps/web
bun run build

# 3. 拼装 standalone：把静态资源 / public / env 复制进去
cp -r .next/static .next/standalone/apps/web/.next/static
cp -r public        .next/standalone/apps/web/public
cp .env.example     .next/standalone/apps/web/.env.local   # 按需填写

# 4. 把 .next/standalone 整体复制到 desktop-shell/server/
#    再用本地 Electron 运行时组装为绿色版（逻辑见 desktop-shell/main.js）
cd ../../../desktop-shell
npm install        # 拉取 Electron
npm start          # 开发模式直接运行桌面窗口
```

`desktop-shell/main.js` 的职责：**启动内置 Next.js 生产服务器 → 等待就绪 → 打开原生窗口加载编辑器 → 退出时关闭服务器**，全程本地、离线可用。

---

## 🔧 与上游 OpenCut 的区别

| 改动 | 说明 |
|---|---|
| 🈶 完整中文本地化 | 编辑器、全部页面、对话框、提示、快捷键说明 |
| 🐛 生产构建修复 | 修复上游 `next build` 的多个遗留类型错误（keybinding/action 守卫缺失、存储适配器构造签名、registry 调用等） |
| 🖥️ 桌面封装 | 新增 `desktop-shell/`，用 Electron 封装为 Windows 绿色版 |

---

## 📄 许可与致谢

本项目基于 **[OpenCut](https://github.com/opencut-app/opencut-classic)**（Copyright 2025-2026 OpenCut），遵循 **[MIT](LICENSE)** 协议开源。在此基础上增加了中文本地化、构建修复与桌面封装。

感谢 OpenCut 团队及其贡献者。MIT 协议允许自由使用、修改与再分发。
