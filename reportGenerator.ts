export interface DailyMetric {
  date: string;
  activeUsers: number;
  newSignups: number;
  revenue: number;
}

export function calculateConversionRate(metrics: DailyMetric[]): number {
  const totalUsers = metrics.reduce((acc, m) => acc + m.activeUsers, 0);
  const totalSignups = metrics.reduce((acc, m) => acc + m.newSignups, 0);

  if (totalUsers === 0) return 0;
  return Number(((totalSignups / totalUsers) * 100).toFixed(2));
}

export function exportMetricsToCsv(metrics: DailyMetric[]): string {
  const header = "Date,ActiveUsers,NewSignups,Revenue";
  const rows = metrics.map(
    (m) => `${m.date},${m.activeUsers},${m.newSignups},${m.revenue.toFixed(2)}`
  );
  return [header, ...rows].join("\n");
}
