<script lang="ts">
	import { untrack } from "svelte";
	import { useStore } from "@/_global/piquo";
	import type { SvelteHTMLAttributes } from "./_models/types";
	import "@/components/shared/Sections/Glass.sass";

	type LinkProps = SvelteHTMLAttributes['all'] & {
		href: string;
		target?: '_blank';
	};
	type ButtonProps = SvelteHTMLAttributes['all'] & {
		href?: never;
		target?: never;
	};
	type Props = (LinkProps | ButtonProps);

	const props: Props = $props();

	const { navOpened, setNavOpened } = useStore('navOpened');

	const isLink = $derived(!!props.href);

	const handleClick = () => {
		if (isLink) {
			setNavOpened(false);
		} else {
			setNavOpened(!navOpened());
		}
	};
</script>
{#if isLink}
	{@const linkProps = props as SvelteHTMLAttributes['a']}
	<a { ...linkProps } onclick={ handleClick } class={[ 'glass mini is_dark', props.class ]}>
		{@render props.children?.()}
	</a>
{:else}
	{@const buttonProps = props as SvelteHTMLAttributes['button']}
	<button { ...buttonProps } type="button" onclick={ handleClick } class={[ 'glass mini is_dark', props.class ]}>
		{@render props.children?.()}
	</button>
{/if}
