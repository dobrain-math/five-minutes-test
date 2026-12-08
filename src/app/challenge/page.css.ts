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

// ── 이번 달 달력(2026-12-08) ─────────────────────────────

const tint = (color: string, percent: number) =>
	`color-mix(in srgb, ${color} ${percent}%, transparent)`;

export const calendarCard = style({ marginBottom: 16 });

export const calendarHeader = style({
	display: 'flex',
	alignItems: 'baseline',
	justifyContent: 'space-between',
	gap: 12,
	marginBottom: 16,
});

/** «N일째 연속 학습 중!» — 달력 칸의 주인공 */
export const streak = style([
	text.title2,
	{ color: vars.color.blue700, wordBreak: 'keep-all' },
]);

export const calendarMonth = style([
	text.label,
	{ flexShrink: 0, color: vars.color.grey500 },
]);

export const calendarGrid = style({
	display: 'grid',
	gridTemplateColumns: 'repeat(7, 1fr)',
	rowGap: 6,
	justifyItems: 'center',
	listStyle: 'none',
});

export const weekday = style([
	text.caption,
	{ paddingBottom: 4, color: vars.color.grey500 },
]);

/** 날짜 동그라미 — data-status 로 색(done 파랑 · missed 빨강 · today 테두리 · future 흐림) */
export const calendarDay = style([
	text.label,
	text.number,
	{
		display: 'grid',
		placeItems: 'center',
		width: 34,
		height: 34,
		borderRadius: vars.radius.full,
		color: vars.color.grey700,
		selectors: {
			'&[data-status="done"]': {
				fontWeight: vars.font.weight.bold,
				color: '#ffffff',
				background: vars.color.blue700,
			},
			'&[data-status="missed"]': {
				fontWeight: vars.font.weight.semibold,
				color: vars.color.red500,
				background: tint(vars.color.red300, 22),
			},
			'&[data-status="today"]': {
				fontWeight: vars.font.weight.bold,
				color: vars.color.blue700,
				boxShadow: `inset 0 0 0 1px ${vars.color.blue700}`,
			},
			'&[data-status="future"]': { color: vars.color.grey400 },
		},
	},
]);

export const legend = style([
	text.caption,
	{
		display: 'flex',
		justifyContent: 'center',
		gap: 16,
		marginTop: 14,
		color: vars.color.grey600,
	},
]);

export const legendItem = style({
	display: 'inline-flex',
	alignItems: 'center',
	gap: 6,
});

export const legendDot = style({
	width: 10,
	height: 10,
	borderRadius: vars.radius.full,
	selectors: {
		'&[data-status="done"]': { background: vars.color.blue700 },
		'&[data-status="missed"]': { background: tint(vars.color.red300, 60) },
	},
});
