<script setup lang="ts">
	import { useStore } from "@/_global/piquo";
	import type { VueHTMLAttributes } from "./_models/types";
	import "@/components/shared/Sections/Glass.sass";
import { computed } from "vue";

	type LinkProps = VueHTMLAttributes['a'] & {
		href: string;
		target?: '_blank';
	};
	type ButtonProps = VueHTMLAttributes['button'] & {
		href?: never;
		target?: never;
	};
	type Props = LinkProps | ButtonProps;

	const props = defineProps<Props>();

	const { navOpened, setNavOpened } = useStore('navOpened');

	const isLink = computed(() => !!props.href);

	const handleClick = () => {
		if (isLink) {
			setNavOpened(false);
		} else {
			setNavOpened(!navOpened());
		}
	};
</script>
<template>
	<a v-if="isLink" v-bind="props" @click="handleClick" :class="[ 'glass mini is_dark', props.class ]">
		<slot />
	</a>
	<button v-else v-bind="props" type="button" @click="handleClick" :class="[ 'glass mini is_dark', props.class ]">
		<slot />
	</button>
</template>
