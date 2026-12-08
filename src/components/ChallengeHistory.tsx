import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import * as layout from '@/styles/utility.css.ts';
import type { ChallengeDay } from '@/utils/challenge.ts';
import * as s from './ReportView.css.ts';

/** '2026-11-17' → '11월 17일' */
const monthDay = (date: string) => {
	const [, m, d] = date.split('-').map(Number);
	return `${m}월 ${d}일`;
};

/**
 * 리포트 아래 «챌린지 기록» — 시트에 쌓인 그 학생 기록(최근 것부터, 2026-11-17).
 * 길어지면 아래 버튼까지 밀어내서 틀린 문제처럼 접어 둔다(2026-12-08). 하루에 여러 번 풀 수 있어 «N일»이 아니라 «N회»
 */
export default function ChallengeHistory({
	history,
}: {
	history: ChallengeDay[];
}) {
	const [open, setOpen] = useState(false);
	if (history.length === 0) return null;
	return (
		<section className={`${layout.card} ${s.historyCard}`}>
			<h2>
				<button
					type="button"
					className={s.disclosure}
					aria-expanded={open}
					aria-controls="challenge-history"
					onClick={() => setOpen((v) => !v)}
				>
					<span className={s.disclosureTitle}>
						챌린지 기록 {history.length}회
					</span>
					<span className={s.disclosureAction}>
						{open ? '접기' : '보기'}
						<ChevronDownIcon
							className={s.chevron}
							strokeWidth={2.25}
							data-open={open}
							aria-hidden
						/>
					</span>
				</button>
			</h2>
			{open && (
				<ol id="challenge-history" className={s.historyList}>
					{/* NOTE: 같은 날 기록이 여러 줄이라 날짜를 key 로 쓰면 기록을 다시 받을 때 옛 줄이 남아 겹쳐 보였다(2026-12-08) */}
					{[...history].reverse().map((day, i) => (
						<li key={i} className={s.historyRow}>
							<span className={s.historyDate}>{monthDay(day.date)}</span>
							<span className={s.historyScope}>
								{day.course} · {day.scope}
							</span>
							<span className={s.historyScore}>
								{day.correct} / {day.total}
							</span>
						</li>
					))}
				</ol>
			)}
		</section>
	);
}
