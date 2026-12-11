export const codes = {
	icon: `---
const icons = {
  home: 'house',
  rss: 'square-rss',
  lock: 'lock',
  desktop: 'desktop',
  folder: 'folder-open',
  tab: 'up-right-from-square',
  arrow: 'circle-right',
  code: 'code',
} as const;
type Icons = keyof typeof icons;

type Props = {
  type: Icons;
}
const props: DeepGuard<Props> = Astro.props;
---
<i class={ \`icon fa-solid fa-\${icons[props.type]}\` }></i>`,
	types: `export type Directions = 'left' | 'center' | 'right' | 'justify';
export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';`,
	pageTitle: `---
type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
type Props = AstroHTMLAttributes['h'] & {
  icon: IconProps['type'];
};
const props: DeepGuard<Props> = Astro.props;
---
<h1 class="page_title">
  <Icon type={ props.icon } />
  <span>
    <slot />
  </span>
</h1>`,
	group: `type Props = AstroHTMLAttributes['div'] & {
  direction?: Directions;
  marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}`
} as const;
