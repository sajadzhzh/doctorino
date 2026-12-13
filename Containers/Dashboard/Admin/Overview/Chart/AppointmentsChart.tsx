
"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "./AppointmentsChart.css";

const chartData = [
  { month: "فروردین", total: 320, completed: 260, cancelled: 35 },
  { month: "اردیبهشت", total: 410, completed: 340, cancelled: 42 },
  { month: "خرداد", total: 380, completed: 315, cancelled: 30 },
  { month: "تیر", total: 460, completed: 390, cancelled: 38 },
  { month: "مرداد", total: 520, completed: 440, cancelled: 45 },
  { month: "شهریور", total: 490, completed: 410, cancelled: 40 },
  { month: "مهر", total: 580, completed: 490, cancelled: 48 },
  { month: "آبان", total: 610, completed: 520, cancelled: 52 },
  { month: "آذر", total: 560, completed: 470, cancelled: 46 },
];

export default function AppointmentsChart() {
  return (
    <section className="admin-appointments-chart">
      <div className="admin-chart-header">
        <div>
          <h2>آمار نوبت‌ها</h2>
          <p>گزارش تعداد نوبت‌های ثبت‌شده در ماه‌های اخیر</p>
        </div>
      </div>

      <div className="admin-chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 5, left: -15, bottom: 0 }}
            barGap={5}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border)"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
            />

            <Tooltip
              cursor={{ fill: "var(--primary-light)", opacity: 0.4 }}
              contentStyle={{
                border: "1px solid var(--border)",
                borderRadius: "10px",
                fontFamily: "inherit",
                fontSize: "12px",
              }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{
                fontSize: "12px",
                paddingBottom: "20px",
              }}
            />

            <Bar
              dataKey="total"
              name="کل نوبت‌ها"
              fill="#1677D2"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="completed"
              name="تکمیل‌شده"
              fill="#16A36A"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="cancelled"
              name="لغوشده"
              fill="#E5484D"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
