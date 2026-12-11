import { Dynamic } from "solid-js/web";
import { useStore } from "@/_global/piquo";
import { propsClass } from "@/_global/lib/utils";
import type { SolidHTMLAttributes } from "./_models/types";
import type { DeepGuard } from "@/_global/types/types";
import "@/components/shared/Sections/Glass.sass";
import { createMemo } from "solid-js";

type LinkProps = SolidHTMLAttributes['a'] & {
	href: string;
	target?: '_blank';
};
type ButtonProps = SolidHTMLAttributes['button'] & {
	href?: never;
	target?: never;
};
type Props = LinkProps | ButtonProps;

export default function GlassButton(props: DeepGuard<Props>) {
	const { navOpened, setNavOpened } = useStore('navOpened');

	const as = createMemo(() => !!props.href ? 'a' : 'button');

	const handleClick = () => {
		if (as() === 'a') {
			setNavOpened(false);
		} else {
			setNavOpened(!navOpened());
		}
	};

	return (
		<Dynamic component={ as() } { ...props } onClick={ handleClick } class="glass mini is_dark" classList={{ ...propsClass(props) }}>
			{ props.children }
		</Dynamic>
	)
}
