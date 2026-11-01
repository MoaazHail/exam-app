'use client';

import { Cell, Pie, PieChart } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/shared/ui/chart';

type ScoreChartProps = {
  correct: number;
  wrong: number;
};

const chartConfig = {
  value: { label: 'Questions' },
  correct: { label: 'Correct', color: '#00bc7d' },
  wrong: { label: 'Incorrect', color: '#ef4444' },
} satisfies ChartConfig;

export default function ScoreChart({ correct, wrong }: ScoreChartProps) {
  // Recharts drops zero-value slices on its own, so a perfect score draws a full green ring
  const data = [
    { status: 'correct', value: correct, fill: 'var(--color-correct)' },
    { status: 'wrong', value: wrong, fill: 'var(--color-wrong)' },
  ];

  return (
    <div className="flex flex-col items-center gap-4 shrink-0">
      <ChartContainer config={chartConfig} className="aspect-square w-48">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
          <Pie data={data} dataKey="value" nameKey="status" innerRadius="72%" outerRadius="100%" strokeWidth={0}>
            {data.map((slice) => (
              <Cell key={slice.status} fill={slice.fill} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>

      {/* Legend */}
      <ul className="flex flex-col gap-1.5 text-sm text-gray-800">
        <li className="flex items-center gap-2">
          <span className="size-3 bg-emerald-500" />
          Correct: {correct}
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 bg-red-500" />
          Incorrect: {wrong}
        </li>
      </ul>
    </div>
  );
}
