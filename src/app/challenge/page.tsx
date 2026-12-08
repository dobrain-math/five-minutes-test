import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router';
import * as home from '@/app/page.css.ts';
import * as report from '@/components/ReportView.css.ts';
import { useTestSessionStore } from '@/store/useTestSessionStore.ts';
import * as brand from '@/styles/brand.css.ts';
import * as layout from '@/styles/utility.css.ts';
import {
	challengeDays,
	login as fetchLogin,
	groupByDate,
} from '@/utils/challenge.ts';
import { formatCardDate } from '@/utils/formatDate.ts';
import * as s from './page.css.ts';

/** 'YYYY-MM-DD'(한국 날짜) → 「12월 5일(금)」 */
const dayTitle = (date: string) =>
	formatCardDate(new Date(`${date}T12:00:00+09:00`).getTime());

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
				<div className={`${layout.container.narrow} ${home.heroInner}`}>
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
