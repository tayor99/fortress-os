"use client";

import { useState, useEffect } from "react";
import { supabase, type FitnessLog } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { WeightChart } from "@/components/fitness/weight-chart";
import { PerformanceChart } from "@/components/fitness/performance-chart";
import { LogForm } from "@/components/fitness/log-form";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";

export default function FitnessPage() {
  const [logs, setLogs] = useState<FitnessLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  async function fetchLogs() {
    try {
      const { data, error } = await supabase
        .from("fitness_logs")
        .select("*")
        .order("week_start_date", { ascending: true });

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching fitness logs:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleLogAdded() {
    fetchLogs();
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="max-w-[1400px] mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Fitness <span className="text-primary">Analytics</span>
            </h1>
            <p className="text-muted-foreground">
              Track your body transformation and performance metrics
            </p>
          </div>

          {/* Charts */}
          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-muted-foreground">
                Loading fitness data...
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weight Chart */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Weight Progress
                </h2>
                <WeightChart logs={logs} />
              </Card>

              {/* Performance Chart */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Performance Metrics
                </h2>
                <PerformanceChart logs={logs} />
              </Card>
            </div>
          )}

          {/* Log Form */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Add Weekly Log
            </h2>
            <LogForm onLogAdded={handleLogAdded} />
          </Card>

          {/* Recent Logs Table */}
          {logs.length > 0 && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Recent Logs
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Week
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Weight (kg)
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Max Pushups
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Skip Time (s)
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Squat Reps
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs
                      .slice(-10)
                      .reverse()
                      .map((log) => (
                        <tr
                          key={log.id}
                          className="border-b border-border/50 hover:bg-accent/50"
                        >
                          <td className="py-3 px-4 text-sm text-foreground">
                            {new Date(log.week_start_date).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-sm text-right font-mono text-primary">
                            {log.body_weight_kg || "-"}
                          </td>
                          <td className="py-3 px-4 text-sm text-right font-mono text-foreground">
                            {log.max_pushups || "-"}
                          </td>
                          <td className="py-3 px-4 text-sm text-right font-mono text-foreground">
                            {log.max_skip_time_sec || "-"}
                          </td>
                          <td className="py-3 px-4 text-sm text-right font-mono text-secondary">
                            {log.squat_50kg_reps || "-"}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
