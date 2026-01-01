"use client";

import { type FitnessLog } from "@/lib/supabase";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";

interface WeightChartProps {
  logs: FitnessLog[];
}

export function WeightChart({ logs }: WeightChartProps) {
  // Filter logs with weight data
  const weightData = logs
    .filter((log) => log.body_weight_kg !== null)
    .map((log) => ({
      date: format(new Date(log.week_start_date), "MMM d"),
      weight: log.body_weight_kg,
    }));

  if (weightData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No weight data yet. Add your first weekly log!
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={weightData}
        margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
        <XAxis dataKey="date" stroke="#71717a" style={{ fontSize: "12px" }} />
        <YAxis
          stroke="#71717a"
          style={{ fontSize: "12px" }}
          domain={["dataMin - 2", "dataMax + 2"]}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#09090b",
            border: "1px solid #27272a",
            borderRadius: "8px",
          }}
          labelStyle={{ color: "#fafafa" }}
        />
        <Line
          type="monotone"
          dataKey="weight"
          stroke="#22c55e"
          strokeWidth={3}
          dot={{ fill: "#22c55e", r: 4 }}
          name="Weight (kg)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
