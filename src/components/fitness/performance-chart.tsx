"use client";

import { type FitnessLog } from "@/lib/supabase";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";

interface PerformanceChartProps {
  logs: FitnessLog[];
}

export function PerformanceChart({ logs }: PerformanceChartProps) {
  // Prepare data for all metrics
  const performanceData = logs
    .filter(
      (log) =>
        log.max_pushups !== null ||
        log.squat_50kg_reps !== null ||
        log.max_skip_time_sec !== null
    )
    .map((log) => ({
      date: format(new Date(log.week_start_date), "MMM d"),
      pushups: log.max_pushups || undefined,
      squats: log.squat_50kg_reps || undefined,
      skipTime: log.max_skip_time_sec || undefined,
    }));

  if (performanceData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No performance data yet. Add your first weekly log!
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={performanceData}
        margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
        <XAxis dataKey="date" stroke="#71717a" style={{ fontSize: "12px" }} />
        <YAxis stroke="#71717a" style={{ fontSize: "12px" }} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#09090b",
            border: "1px solid #27272a",
            borderRadius: "8px",
          }}
          labelStyle={{ color: "#fafafa" }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="pushups"
          stroke="#22c55e"
          strokeWidth={2}
          dot={{ fill: "#22c55e", r: 3 }}
          name="Max Pushups"
        />
        <Line
          type="monotone"
          dataKey="squats"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ fill: "#3b82f6", r: 3 }}
          name="Squat Reps (50kg)"
        />
        <Line
          type="monotone"
          dataKey="skipTime"
          stroke="#eab308"
          strokeWidth={2}
          dot={{ fill: "#eab308", r: 3 }}
          name="Skip Time (sec)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
