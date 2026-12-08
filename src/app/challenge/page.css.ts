import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css.ts';
import { text } from '@/styles/typography.css.ts';

export const dayList = style({
	display: 'flex',
	flexDirection: 'column',
	gap: 12,
	listStyle: 'none',
});

/** 날짜 한 묶음 머리: «12월 5일(금) … 6회» */
export const dayHeader = style({
	display: 'flex',
	alignItems: 'baseline',
	justifyContent: 'space-between',
	gap: 12,
});

export const dayDate = style([
	text.body1,
	{ fontWeight: vars.font.weight.bold, color: vars.color.grey900 },
]);

export const dayCount = style([
	text.label,
	text.number,
	{ flexShrink: 0, color: vars.color.grey500 },
]);

export const empty = style([
	text.body2,
	{ padding: '40px 0', textAlign: 'center', color: vars.color.grey600 },
]);
