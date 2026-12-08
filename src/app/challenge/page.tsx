import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import * as home from '@/app/page.css.ts';
import * as report from '@/components/ReportView.css.ts';
import { useTestSessionStore } from '@/store/useTestSessionStore.ts';
import * as brand from '@/styles/brand.css.ts';
import * as layout from '@/styles/utility.css.ts';
import {
	type CalendarStatus,
	type ChallengeDay,
	type YearMonth,
	challengeDays,
	login as fetchLogin,
	groupByDate,
	monthCalendar,
	shiftMonth,
	streakDays,
} from '@/utils/challenge.ts';
import { formatCardDate } from '@/utils/formatDate.ts';
import * as s from './page.css.ts';

/** 'YYYY-MM-DD'(한국 날짜) → 「12월 5일(금)」 */
const dayTitle = (date: string) =>
	formatCardDate(new Date(`${date}T12:00:00+09:00`).getTime());

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const STATUS_LABEL: Record<CalendarStatus, string> = {
	done: '참여',
	missed: '미참여',
	today: '오늘',
	future: '',
	before: '',
};

/** 기록 화면 맨 위: «N일째 연속 학습 중!» + 이번 달 달력(참여 파랑 · 빠진 날 빨강, 2026-12-08) */
function ChallengeCalendar({ history }: { history: ChallengeDay[] }) {
	const streak = streakDays(history);
	// 보는 달. undefined = 이번 달 — «<»·«>»로 넘긴다(2026-12-08)
	const [view, setView] = useState<YearMonth>();
	const { year, month, firstWeekday, days, hasPrev, hasNext } = monthCalendar(
		history,
		undefined,
		view,
	);
	const go = (by: number) => setView(shiftMonth({ year, month }, by));
	return (
		<section className={`${layout.card} ${s.calendarCard}`}>
			<h2 className={s.streak}>
				{streak > 0
					? `${streak}일째 연속 학습 중!`
					: '오늘부터 연속 학습을 시작해 보세요!'}
			</h2>
			<div className={s.calendarHeader}>
				<button
					type="button"
					className={s.monthButton}
					onClick={() => go(-1)}
					disabled={!hasPrev}
					aria-label="지난달"
				>
					<ChevronLeftIcon className={s.monthIcon} strokeWidth={2.25} />
				</button>
				<span className={s.calendarMonth} aria-live="polite">
					{year}년 {month}월
				</span>
				<button
					type="button"
					className={s.monthButton}
					onClick={() => go(1)}
					disabled={!hasNext}
					aria-label="다음 달"
				>
					<ChevronRightIcon className={s.monthIcon} strokeWidth={2.25} />
				</button>
			</div>
			<ol className={s.calendarGrid}>
				{WEEKDAYS.map((w) => (
					<li key={w} className={s.weekday} aria-hidden>
						{w}
					</li>
				))}
				{days.map(({ day, status }) => (
					<li
						key={day}
						className={s.calendarDay}
						data-status={status}
						style={
							day === 1 ? { gridColumnStart: firstWeekday + 1 } : undefined
						}
						aria-label={`${month}월 ${day}일 ${STATUS_LABEL[status]}`.trim()}
					>
						{day}
					</li>
				))}
			</ol>
			<div className={s.legend} aria-hidden>
				<span className={s.legendItem}>
					<span className={s.legendDot} data-status="done" />
					참여
				</span>
				<span className={s.legendItem}>
					<span className={s.legendDot} data-status="missed" />
					미참여
				</span>
			</div>
		</section>
	);
}

/**
 * 챌린지 기록만 보는 화면(2026-12-08) — 리포트 아래에 쌓이니 지저분해서 따로 뺐다.
 * 홈 머리 띠·리포트에서 들어온다. 같은 날 기록은 한 카드로 묶는다(groupByDate)
 */
export default function ChallengePage() {
	const navigate = useNavigate();
	const login = useTestSessionStore((st) => st.login);
	const setLogin = useTestSessionStore((st) => st.setLogin);

	// 저장해 둔 기록은 옛것일 수 있어 한 번 새로 받아 온다. 실패하면 있는 것만 보여 준다
	useEffect(() => {
		if (!login) return;
		void fetchLogin(login.name, login.code).then(
			(r) => r.ok && setLogin(r.login),
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps -- 화면을 열 때 한 번
	}, []);

	if (!login) return <Navigate to="/" replace />;

	const groups = groupByDate(login.history);
	// 홈·리포트에서 들어오면 그 화면으로, 주소로 바로 열었으면 홈으로
	const goBack = () =>
		(window.history.state?.idx ?? 0) > 0 ? navigate(-1) : navigate('/');

	return (
		<main className={layout.page}>
			<header className={brand.brandBand}>
				<div className={home.heroInner}>
					<div className={layout.titleRow}>
						<h1 className={home.heroTitle}>챌린지 기록</h1>
						<button
							type="button"
							className={home.logoutButton}
							onClick={goBack}
						>
							돌아가기
						</button>
					</div>
					<div className={home.heroMeta}>
						<span className={home.heroStreak}>
							{login.name} 학생 · {challengeDays(login.history)}일 참여 · 총{' '}
							{login.history.length}회
						</span>
					</div>
				</div>
			</header>

			<div className={`${layout.container.narrow} ${layout.content}`}>
				<ChallengeCalendar history={login.history} />
				{groups.length === 0 ? (
					<p className={s.empty}>아직 챌린지 기록이 없습니다.</p>
				) : (
					<ol className={s.dayList}>
						{groups.map((group) => (
							<li key={group.date} className={layout.card}>
								<h2 className={s.dayHeader}>
									<span className={s.dayDate}>{dayTitle(group.date)}</span>
									<span className={s.dayCount}>{group.items.length}회</span>
								</h2>
								<ol className={report.historyList}>
									{/* NOTE: 같은 날 기록끼리는 날짜가 같아 순번을 key 로(2026-12-08 겹침 사고) */}
									{group.items.map((day, i) => (
										<li key={i} className={report.historyRow}>
											<span className={report.historyScope}>
												{day.course} · {day.scope}
											</span>
											<span className={report.historyScore}>
												{day.correct} / {day.total}
											</span>
										</li>
									))}
								</ol>
							</li>
						))}
					</ol>
				)}
			</div>
		</main>
	);
}
