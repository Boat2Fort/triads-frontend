import { buildVisitorReportRows, VisitorReport } from './visitor-report'

const report: VisitorReport = {
	trackingStart: '2026-12-09T07:00:00.000Z',
	visitors: 40,
	newPlayers: 20,
	completedFirst: 15,
	played2: 10,
	played5: 5,
	played10: 2,
	activeEligible: 8,
	stillActive: 6,
}

describe('buildVisitorReportRows', () => {
	it('takes percentages of New players and leaves the base rows without one', () => {
		const rows = buildVisitorReportRows(report)
		expect(rows.map((row) => [row.metric, row.count, row.percent])).toEqual([
			['Unique visitors', 40, null],
			['New players', 20, null],
			['Completed first Daily', 15, 75],
			['Returned (2+ days)', 10, 50],
			['Played 5+ days', 5, 25],
			['Played 10+ days', 2, 10],
			['Still active', 6, 75],
		])
	})

	it('takes Still active as a percentage of players eligible by age', () => {
		const stillActive = buildVisitorReportRows(report).at(-1)
		expect(stillActive?.percentOf).toBe('of 8')
	})

	it('shows 0% rather than dividing by zero before anyone plays', () => {
		const rows = buildVisitorReportRows({ ...report, newPlayers: 0, completedFirst: 0, activeEligible: 0, stillActive: 0 })
		expect(rows.find((row) => row.metric === 'Completed first Daily')?.percent).toBe(0)
		expect(rows.at(-1)?.percent).toBe(0)
	})
})
