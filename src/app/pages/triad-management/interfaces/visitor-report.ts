/** Response of GET triads/daily/visitor-report. Terms are defined in GLOSSARY.md. */
export interface VisitorReport {
	trackingStart: string | null
	visitors: number
	newPlayers: number
	completedFirst: number
	played2: number
	played5: number
	played10: number
	activeEligible: number
	stillActive: number
}

export interface VisitorReportRow {
	metric: string
	definition: string
	count: number
	/** Whole-number percentage, or null when the row has no percentage. */
	percent: number | null
	/** What the percentage is taken of, when it is not all New players. */
	percentOf?: string
}

function percent(count: number, base: number): number {
	return base ? Math.round((count / base) * 100) : 0
}

export function buildVisitorReportRows(report: VisitorReport): VisitorReportRow[] {
	const ofNew = (count: number) => percent(count, report.newPlayers)
	return [
		{
			metric: 'Unique visitors',
			definition: 'Browsers that opened the Daily site for the first time since tracking started and had never played before.',
			count: report.visitors,
			percent: null,
		},
		{
			metric: 'New players',
			definition: 'Unique visitors who started their first Daily puzzle. All percentages below are of this number.',
			count: report.newPlayers,
			percent: null,
		},
		{
			metric: 'Completed first Daily',
			definition: 'New players who finished (won or lost) their first Daily.',
			count: report.completedFirst,
			percent: ofNew(report.completedFirst),
		},
		{
			metric: 'Returned (2+ days)',
			definition: 'New players who came back and played the Daily on a later day.',
			count: report.played2,
			percent: ofNew(report.played2),
		},
		{
			metric: 'Played 5+ days',
			definition: 'New players who played the Daily on at least 5 different days.',
			count: report.played5,
			percent: ofNew(report.played5),
		},
		{
			metric: 'Played 10+ days',
			definition: 'New players who played the Daily on at least 10 different days.',
			count: report.played10,
			percent: ofNew(report.played10),
		},
		{
			metric: 'Still active',
			definition: `New players who started 7+ days ago and played a Daily in the last 7 days. The rest of those ${report.activeEligible} have dropped out.`,
			count: report.stillActive,
			percent: percent(report.stillActive, report.activeEligible),
			percentOf: `of ${report.activeEligible}`,
		},
	]
}
