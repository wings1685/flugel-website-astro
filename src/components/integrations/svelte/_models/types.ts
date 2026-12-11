import type { HTMLAttributes } from "svelte/elements";

export type SvelteHTMLAttributes = {
	all: HTMLAttributes<HTMLElement>;
	a: HTMLAttributes<HTMLAnchorElement>;
	button: HTMLAttributes<HTMLButtonElement>;
};
