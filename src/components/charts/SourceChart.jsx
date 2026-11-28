import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function SourceChart({ data }) {
  if (!data?.length)
    return <p className="text-sm text-stone-500">No source data.</p>
  return (
    <div className="h-72 w-full" role="img" aria-label="Candidate source chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid
            stroke="var(--color-hireflow-border)"
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="source"
            tick={{ fill: 'var(--color-hireflow-muted)', fontSize: 12 }}
          />
          <YAxis
            allowDecimals={false}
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
          <Bar
            dataKey="candidates"
            fill="var(--color-hireflow-primary)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
