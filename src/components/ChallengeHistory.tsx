import { Link } from 'react-router';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import * as layout from '@/styles/utility.css.ts';
import type { ChallengeDay } from '@/utils/challenge.ts';
import * as s from './ReportView.css.ts';

/**
 * 리포트 아래 «챌린지 기록 N회 · 보기 ›» 한 줄 — 목록은 /challenge 화면에서 날짜별로 본다(2026-12-08).
 * 리포트 아래에 다 펼치면 기록이 쌓일수록 버튼까지 밀려나서 따로 뺐다. 하루 여러 번 풀 수 있어 «N일»이 아니라 «N회»
 */
export default function ChallengeHistory({
	history,
}: {
	history: ChallengeDay[];
}) {
	if (history.length === 0) return null;
	return (
		<Link to="/challenge" className={`${layout.card} ${s.historyLink}`}>
			<span className={s.disclosureTitle}>챌린지 기록 {history.length}회</span>
			<span className={s.disclosureAction}>
				보기
				<ChevronRightIcon
					className={s.chevron}
					strokeWidth={2.25}
					aria-hidden
				/>
			</span>
		</Link>
	);
}
