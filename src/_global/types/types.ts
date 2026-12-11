import type { HTMLAttributes } from "astro/types";

export type AstroHTMLAttributes = {
	div: HTMLAttributes<'div'>;
	section: HTMLAttributes<'section'>;
	h: HTMLAttributes<'h1'>;
	p: HTMLAttributes<'p'>;
	ul: HTMLAttributes<'ul'>;
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';

export type DeepGuard<T> = {
	readonly [K in keyof T]: T[K] extends object
		? DeepGuard<T[K]>
		: T[K];
};
