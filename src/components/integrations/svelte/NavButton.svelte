<script lang="ts">
	import { useStore } from "@/_global/piquo";
	import type { Months } from "@/_global/lib/shared";
	import type { DeepGuard } from "@/_global/types/types";
	import type { SvelteHTMLAttributes } from "./_models/types";
	import "@/components/shared/Sections/Glass.sass";

	type Props = SvelteHTMLAttributes['button'] & {
		month: Months;
		name: string;
	};

	const props: DeepGuard<Props> = $props();

	const { selectedMonth, setSelectedMonth } = useStore('selectedMonth');

	const handleClick = () => {
		if (selectedMonth()) return;

		setSelectedMonth(props.month);
	};
</script>
<button type="button" onclick={ handleClick } class={[ 'glass mini is_dark btn_nav', props.class ]} data-testid="btn-nav" data-month={ props.month }>{ props.name }</button>
