<script setup lang="ts">
	import { useStore } from "@/_global/piquo";
	import type { Months } from "@/_global/lib/shared";
	import type { VueHTMLAttributes } from "./_models/types";
	import "@/components/shared/Sections/Glass.sass";

	type Props = VueHTMLAttributes['button'] & {
		month: Months;
		name: string;
	};

	const props = defineProps<Props>();

	const { selectedMonth, setSelectedMonth } = useStore('selectedMonth');

	const handleClick = () => {
		if (selectedMonth()) return;

		setSelectedMonth(props.month);
	};
</script>
<template>
	<button type="button" @click="handleClick" :class="[ 'glass mini is_dark btn_nav', props.class ]" data-testid="btn-nav" :data-month="props.month">{{ props.name }}</button>
</template>
