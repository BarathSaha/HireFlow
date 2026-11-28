import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function FunnelChart({ data }) {
  if (!data?.length)
    return <p className="text-sm text-stone-500">No funnel data.</p>
  return (
    <div className="h-72 w-full" role="img" aria-label="Candidate funnel chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 4, right: 16 }}>
          <CartesianGrid
            stroke="var(--color-hireflow-border)"
            horizontal={false}
          />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fill: 'var(--color-hireflow-muted)', fontSize: 12 }}
          />
          <YAxis
            type="category"
            dataKey="stage"
            width={72}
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
            dataKey="count"
            fill="var(--color-hireflow-primary)"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
