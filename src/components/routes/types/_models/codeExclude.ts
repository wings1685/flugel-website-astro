export const codes = {
	glass: `type Props = {
  mini?: boolean;
  isDark?: boolean;
} & ((AstroHTMLAttributes['div'] & {
  as?: 'div';
}) | (AstroHTMLAttributes['section'] & {
  as: 'section';
}));`
} as const;
