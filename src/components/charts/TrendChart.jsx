import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function TrendChart({ data }) {
  if (!data?.length)
    return <p className="text-sm text-stone-500">No trend data.</p>
  return (
    <div
      className="h-72 w-full"
      role="img"
      aria-label="Time to hire trend chart"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid
            stroke="var(--color-hireflow-border)"
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--color-hireflow-muted)', fontSize: 12 }}
          />
          <YAxis
            unit="d"
            tick={{ fill: 'var(--color-hireflow-muted)', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-hireflow-surface)',
              borderColor: 'var(--color-hireflow-border)',
              borderRadius: '0.875rem',
              color: 'var(--color-hireflow-text)',
            }}
          />
          <Line
            type="monotone"
            dataKey="days"
            stroke="var(--color-hireflow-primary)"
            strokeWidth={3}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
