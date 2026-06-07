import type { Metadata } from "next";
import { BasePage } from "@/app/base-page";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { SOCIAL_LINKS } from "@/site/social";

export const metadata: Metadata = {
	title: "隐私政策 - OpenCut",
	description:
		"了解 OpenCut 如何处理您的数据和隐私。我们承诺在您编辑视频时保护您的信息。",
	openGraph: {
		title: "隐私政策 - OpenCut",
		description:
			"了解 OpenCut 如何处理您的数据和隐私。我们承诺在您编辑视频时保护您的信息。",
		type: "website",
	},
};

export default function PrivacyPage() {
	return (
		<BasePage
			title="隐私政策"
			description="了解我们如何处理您的数据和隐私。如有任何疑问，请联系我们。"
		>
			<Accordion type="single" collapsible className="w-full">
				<AccordionItem
					value="quick-summary"
					className="rounded-2xl border px-5"
				>
					<AccordionTrigger className="no-underline!">
						快速摘要
					</AccordionTrigger>
					<AccordionContent>
						<h3 className="mb-3 text-lg font-medium">
							您的内容绝不会离开您的设备。
						</h3>
						<ol className="list-decimal space-y-2 pl-6">
							<li>
								基本编辑都在您的浏览器本地进行——我们绝不会看到您的文件
							</li>
							<li>
								像自动字幕这样的 AI 功能也在您的浏览器本地运行——不会上传任何内容
							</li>
							<li>
								OpenCut 目前不需要账户或登录
							</li>
							<li>项目数据保存在您的设备上，而非我们的服务器上</li>
							<li>
								我们使用匿名化分析来改进应用，但不会追踪任何个人视频内容
							</li>
							<li>您可以随时从浏览器中清除本地数据</li>
							<li>
								我们不会向任何人出售或共享您的数据（我们甚至根本没有这些数据）
							</li>
						</ol>
						<p className="mt-4">
							有疑问？请发送邮件至{" "}
							<a
								href="mailto:oss@opencut.app"
								className="text-primary hover:underline"
							>
								oss@opencut.app
							</a>
						</p>
					</AccordionContent>
				</AccordionItem>
			</Accordion>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">我们如何处理您的内容</h2>
				<p>
					<strong>
						所有编辑和处理都在您的设备本地进行。
					</strong>{" "}
					我们绝不会上传、存储或访问您的视频或音频文件。您的内容始终完全私密并在您的掌控之中。像自动字幕这样的 AI 驱动功能也会使用设备端模型在您的浏览器中运行——任何内容都不会离开您的设备。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">账户与身份验证</h2>
				<p>
					OpenCut 目前不提供用户账户、登录或 Google 登录功能。
				</p>
				<p>
					由于目前没有账户系统，我们不会收集账户邮箱、个人资料信息或 OAuth 身份数据。
				</p>
				<p>
					您的项目绝不会存储在我们的服务器上。所有项目数据，包括名称、缩略图和创建日期，都使用 IndexedDB 本地存储在您的浏览器中。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">数据分析</h2>
				<p>
					我们使用{" "}
					<a
						href="https://www.databuddy.cc"
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary hover:underline"
					>
						Databuddy
					</a>{" "}
					进行基本的匿名访客计数。我们不会追踪点击、交互或您使用编辑器的方式。
				</p>
				<p>
					我们不收集任何个人信息，不追踪任何个人用户，也不存储任何可能识别您身份的数据。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">本地存储与 Cookie</h2>
				<p>我们使用浏览器本地存储和 IndexedDB 来：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>将您的项目本地保存在您的设备上</li>
					<li>记住您的编辑器偏好和设置</li>
					<li>存储编辑器在不同会话之间正常工作所需的应用状态</li>
				</ul>
				<p>
					所有数据都保存在您的设备上，并且可以随时通过浏览器设置清除。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">第三方服务</h2>
				<p>OpenCut 集成了以下服务：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						<strong>Vercel：</strong>用于托管和内容分发
					</li>
					<li>
						<strong>Databuddy：</strong>用于匿名化数据分析
					</li>
				</ul>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">您的权利</h2>
				<p>您对自己的数据拥有完全的控制权：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>目前使用 OpenCut 无需任何账户</li>
					<li>清除本地存储即可移除所有已保存的项目</li>
					<li>如有任何隐私方面的顾虑，请联系我们</li>
				</ul>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">开源透明</h2>
				<p>
					OpenCut 完全开源。您可以审查我们的代码，确切了解我们如何处理数据，如果您愿意，甚至可以自行托管该应用。
				</p>
				<p>
					在{" "}
					<a
						href={SOCIAL_LINKS.github}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary hover:underline"
					>
						GitHub
					</a>
					{" "}上查看我们的源代码。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">联系我们</h2>
				<p>对本隐私政策或我们处理数据的方式有疑问？</p>
				<p>
					在我们的{" "}
					<a
						href={`${SOCIAL_LINKS.github}/issues`}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary hover:underline"
					>
						GitHub 仓库
					</a>
					{" "}提交 issue，发送邮件至{" "}
					<a
						href="mailto:oss@opencut.app"
						className="text-primary hover:underline"
					>
						oss@opencut.app
					</a>
					，或在{" "}
					<a
						href={SOCIAL_LINKS.x}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary hover:underline"
					>
						X (Twitter)
					</a>
					{" "}上联系我们。
				</p>
			</section>

			<Separator />

			<p className="text-muted-foreground text-sm">
				最后更新：2026 年 3 月 15 日
			</p>
		</BasePage>
	);
}
