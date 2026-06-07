import type { MutableRefObject } from "react";
import type { TAction } from "./definitions";
import { ACTIONS } from "./definitions";

export type { TAction };

export type TActionArgsMap = {
	"seek-forward": { seconds: number } | undefined;
	"seek-backward": { seconds: number } | undefined;
	"jump-forward": { seconds: number } | undefined;
	"jump-backward": { seconds: number } | undefined;
	"remove-media-asset": { projectId: string; assetId: string };
	"remove-media-assets": { projectId: string; assetIds: string[] };
};

type TKeysWithValueUndefined<T> = {
	[K in keyof T]: undefined extends T[K] ? K : never;
}[keyof T];

export type TActionWithArgs = keyof TActionArgsMap;

export type TActionWithOptionalArgs =
	| TActionWithNoArgs
	| TKeysWithValueUndefined<TActionArgsMap>;

export type TActionWithNoArgs = Exclude<TAction, TActionWithArgs>;

/**
 * Actions whose argument is required and therefore cannot be invoked from a
 * bare keybinding. Keep in sync with the entries of {@link TActionArgsMap}
 * whose value type does NOT include `undefined`.
 */
const ACTIONS_WITH_REQUIRED_ARGS: ReadonlySet<TActionWithArgs> = new Set([
	"remove-media-asset",
	"remove-media-assets",
]);

/**
 * Runtime guard for {@link TActionWithOptionalArgs}: a known action that can be
 * invoked without arguments (i.e. any action except those with required args).
 */
export function isActionWithOptionalArgs(
	value: unknown,
): value is TActionWithOptionalArgs {
	return (
		typeof value === "string" &&
		Object.hasOwn(ACTIONS, value) &&
		!ACTIONS_WITH_REQUIRED_ARGS.has(value as TActionWithArgs)
	);
}

export type TArgOfAction<A extends TAction> = A extends TActionWithArgs
	? TActionArgsMap[A]
	: undefined;

export type TActionFunc<A extends TAction> = A extends TActionWithArgs
	? (arg: TArgOfAction<A>, trigger?: TInvocationTrigger) => void
	: (_?: undefined, trigger?: TInvocationTrigger) => void;

export type TInvocationTrigger = "keypress" | "mouseclick";

export type TBoundActionList = {
	[A in TAction]?: Array<TActionFunc<A>>;
};

export type TActionHandlerOptions =
	| MutableRefObject<boolean>
	| boolean
	| undefined;
