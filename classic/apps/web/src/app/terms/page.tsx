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
	title: "服务条款 - OpenCut",
	description:
		"OpenCut 的服务条款。为我们这款免费开源的视频编辑器提供公平、透明的条款。",
	openGraph: {
		title: "服务条款 - OpenCut",
		description:
			"OpenCut 的服务条款。为我们这款免费开源的视频编辑器提供公平、透明的条款。",
		type: "website",
	},
};

export default function TermsPage() {
	return (
		<BasePage
			title="服务条款"
			description="为我们这款免费开源的视频编辑器提供公平、透明的条款。如有任何疑问，请联系我们。"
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
							您拥有自己的内容，我们一无所有。
						</h3>
						<ol className="list-decimal space-y-2 pl-6">
							<li>
								一切都在您的浏览器本地运行——任何内容都不会上传到我们的服务器
							</li>
							<li>
								我们绝不会主张对您内容的所有权
							</li>
							<li>
								个人和商业用途均可免费使用，没有水印或限制
							</li>
							<li>
								您需对自己的使用方式负责——请勿违法
							</li>
							<li>
								服务按"现状"提供——我们无法保证完美的正常运行时间
							</li>
							<li>
								开源意味着您可以审查我们的代码，并在需要时自行托管
							</li>
							<li>
								无需账户——您导出的视频始终属于您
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
				<h2 className="text-2xl font-semibold">您的内容，您的权利</h2>
				<p>
					<strong>您创作的一切都归您所有。</strong>所有编辑和处理都在您的设备本地进行。我们绝不会看到、存储或访问您的文件。对于您使用 OpenCut 创作的视频、项目或任何内容，我们不主张任何所有权、授权或权利。
				</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						您的内容绝不会离开您的设备
					</li>
					<li>您保留对自己内容的所有知识产权</li>
					<li>您可以按自己的意愿导出和使用您的内容</li>
					<li>OpenCut 没有水印，也没有授权限制</li>
				</ul>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">您可以如何使用 OpenCut</h2>
				<p>OpenCut 可免费用于个人和商业用途。您可以：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						创作用于个人、教育或商业目的的视频
					</li>
					<li>将 OpenCut 用于客户工作和付费项目</li>
					<li>分享和分发使用 OpenCut 创作的视频</li>
					<li>
						修改和分发 OpenCut 软件（依据 MIT 许可证）
					</li>
				</ul>
				<p>
					您需对自己使用 OpenCut 的方式及所创作的内容负责。请勿将其用于您所在司法管辖区内的任何违法活动。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">AI 功能</h2>
				<p>
					像自动字幕这样的 AI 功能完全使用设备端模型在您的浏览器中运行。任何内容都不会上传到任何服务器。这些功能是可选的——您无需使用它们也能使用 OpenCut。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">服务</h2>
				<p>
					OpenCut 目前不需要账户。本服务按"现状"提供，不附带任何担保。尽管我们力求可靠，但无法保证服务不会中断。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">开源带来的益处</h2>
				<p>由于 OpenCut 是开源的，您还享有额外的权利：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>审查我们的代码，确切了解我们如何处理您的数据</li>
					<li>在您自己的服务器上自行托管 OpenCut</li>
					<li>修改软件以满足您的需求</li>
					<li>将改进贡献回社区</li>
				</ul>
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
					{" "}上查看我们的源代码和许可证。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">限制与责任</h2>
				<p>
					OpenCut 免费提供。在法律允许的范围内：
				</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>我们不对任何数据或内容的丢失承担责任</li>
					<li>
						项目存储在您的浏览器中，如果您清除浏览器数据，可能会丢失
					</li>
					<li>我们不对您使用本服务的方式负责</li>
					<li>我们的责任以法律允许的最大限度为限</li>
				</ul>
				<p>
					由于您的内容保存在您的设备上，我们无法找回丢失的项目。请考虑在编辑完成后导出重要的视频。
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">服务变更</h2>
				<p>我们可能会更新 OpenCut 及本条款：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>对于本条款的重大变更，我们会通知您</li>
					<li>继续使用即表示您接受任何更新</li>
					<li>如果您愿意，始终可以自行托管旧版本</li>
					<li>重大变更将在 GitHub 上与社区讨论</li>
				</ul>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">停止使用</h2>
				<p>您可以随时停止使用 OpenCut：</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>清除您的浏览器数据即可移除本地项目</li>
				</ul>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">联系我们</h2>
				<p>对这些条款有疑问，或需要报告问题？</p>
				<p>
					通过我们的{" "}
					<a
						href={`${SOCIAL_LINKS.github}/issues`}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary hover:underline"
					>
						GitHub 仓库
					</a>
					{" "}联系我们，发送邮件至{" "}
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
				<p>
					本条款受您所在司法管辖区的适用法律管辖。我们更倾向于通过开源社区中友好的讨论来解决争议。
				</p>
			</section>
			<Separator />
			<p className="text-muted-foreground text-sm">
				最后更新：2026 年 3 月 15 日
			</p>
		</BasePage>
	);
}
