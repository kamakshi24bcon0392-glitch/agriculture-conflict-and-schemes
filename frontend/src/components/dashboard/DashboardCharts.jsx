import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { conflictSeverityData, schemeDistributionData } from '../../data/demoData'

function DashboardCharts() {
  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-text">Scheme Distribution (Demo)</h2>
            <p className="text-xs text-text/60">Sample entries grouped by policy category</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#EAF3E7] px-2.5 py-0.5 text-[11px] font-semibold text-primary">
            Demo Chart
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={schemeDistributionData}
              margin={{ top: 8, right: 12, left: -18, bottom: 16 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E8ECE5" />
              <XAxis
                dataKey="category"
                interval={0}
                angle={-15}
                textAnchor="end"
                height={50}
                tick={{ fontSize: 10.5, fill: '#4B5563' }}
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#4B5563' }} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #DCE5D7',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="count" name="Demo Schemes" fill="#14532D" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-text">Conflict Severity Breakdown (Demo)</h2>
            <p className="text-xs text-text/60">Illustrative severity spread across demo cases</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#FDF0E1] px-2.5 py-0.5 text-[11px] font-semibold text-warning">
            Illustrative
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={conflictSeverityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={46}
                  outerRadius={76}
                  paddingAngle={4}
                >
                  {conflictSeverityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #DCE5D7',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="space-y-2.5">
            {conflictSeverityData.map((entry) => (
              <li
                key={entry.name}
                className="flex items-center justify-between rounded-xl border border-[#EEF2EC] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
              >
                <span className="flex items-center gap-2 font-medium text-text">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  {entry.name} Severity
                </span>
                <span className="font-bold text-text">{entry.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  )
}

export default DashboardCharts
