
interface AnalyticsChartProps {
  title: string
  labels: string[]
  primaryData: number[]
  secondaryData?: number[]
  primaryLabel?: string
  secondaryLabel?: string
  maxValue: number
}

export default function AnalyticsChart({
  title,
  labels,
  primaryData,
  secondaryData,
  primaryLabel = 'Visualizações',
  secondaryLabel = 'Cliques',
  maxValue,
}: AnalyticsChartProps) {
  const width = 340
  const height = 170
  const left = 34
  const right = 8
  const top = 10
  const bottom = 25

  const chartWidth = width - left - right
  const chartHeight = height - top - bottom

  const getPoints = (data: number[]) =>
    data
      .map((value, index) => {
        const x = left + (index / Math.max(data.length - 1, 1)) * chartWidth
        const y = top + chartHeight - (value / maxValue) * chartHeight
        return `${x},${y}`
      })
      .join(' ')

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-3">
      <h3 className="mb-3 text-sm font-bold text-gray-900">
        {title}
      </h3>

      <div className="mb-3 flex flex-wrap items-center justify-center gap-4">
        <span className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          {primaryLabel}
        </span>

        {secondaryData && (
          <span className="flex items-center gap-1.5 text-xs text-gray-600">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-800" />
            {secondaryLabel}
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={title}
      >
        {[0, 1, 2, 3].map((step) => {
          const y = top + (chartHeight / 3) * step
          const value = Math.round(maxValue - (maxValue / 3) * step)

          return (
            <g key={step}>
              <line
                x1={left}
                y1={y}
                x2={width - right}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
              <text
                x={left - 6}
                y={y + 3}
                textAnchor="end"
                fontSize="9"
                fill="#64748b"
              >
                {value >= 1000 ? `${value / 1000}k` : value}
              </text>
            </g>
          )
        })}

        {labels.map((label, index) => {
          const x = left + (index / Math.max(labels.length - 1, 1)) * chartWidth

          return (
            <text
              key={label}
              x={x}
              y={height - 5}
              textAnchor="middle"
              fontSize="9"
              fill="#64748b"
            >
              {label}
            </text>
          )
        })}

        {secondaryData && (
          <polyline
            points={getPoints(secondaryData)}
            fill="none"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        <polyline
          points={getPoints(primaryData)}
          fill="none"
          stroke="#facc15"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {primaryData.map((value, index) => {
          const x = left + (index / Math.max(primaryData.length - 1, 1)) * chartWidth
          const y = top + chartHeight - (value / maxValue) * chartHeight

          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="3"
              fill="#facc15"
              stroke="white"
              strokeWidth="1"
            />
          )
        })}
      </svg>
    </section>
  )
}
