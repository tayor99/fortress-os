"use client";

import { useEffect, useState } from "react";
import { format, subDays, startOfDay } from "date-fns";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { supabase, type DailyLog } from "@/lib/supabase";

export function HabitHeatmap() {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  async function fetchLogs() {
    try {
      const { data, error } = await supabase
        .from("daily_logs")
        .select("*")
        .order("date", { ascending: false })
        .limit(365);

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching daily logs:", error);
    } finally {
      setLoading(false);
    }
  }

  // Generate 365 days array
  const days = Array.from({ length: 365 }, (_, i) => {
    const date = startOfDay(subDays(new Date(), 364 - i));
    return date;
  });

  // Create a map for quick lookup
  const logMap = new Map(
    logs.map((log) => [format(new Date(log.date), "yyyy-MM-dd"), log])
  );

  // Calculate completion rate for a day
  const getCompletionRate = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const log = logMap.get(dateStr);

    if (!log) return 0;

    const completed = [
      log.no_phone_am,
      log.prayer_study,
      log.deep_work,
      log.workout,
    ].filter(Boolean).length;

    return completed / 4; // 0 to 1
  };

  // Get color intensity based on completion rate
  const getColor = (rate: number) => {
    if (rate === 0) return "bg-muted";
    if (rate <= 0.25) return "bg-primary/20";
    if (rate <= 0.5) return "bg-primary/40";
    if (rate <= 0.75) return "bg-primary/60";
    return "bg-primary";
  };

  // Group days by week
  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];

  days.forEach((day, index) => {
    currentWeek.push(day);
    if (currentWeek.length === 7 || index === days.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  if (loading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-muted rounded w-32 mb-4" />
          <div className="h-32 bg-muted rounded" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          365-Day Habit Streak
        </h3>
        <p className="text-sm text-muted-foreground">
          Tracking: No Phone AM • Prayer/Study • Deep Work • Workout
        </p>
      </div>

      <TooltipProvider>
        <div className="overflow-x-auto">
          <div className="inline-flex gap-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day) => {
                  const rate = getCompletionRate(day);
                  const dateStr = format(day, "yyyy-MM-dd");
                  const log = logMap.get(dateStr);
                  const completed = log
                    ? [
                        log.no_phone_am && "No Phone AM",
                        log.prayer_study && "Prayer/Study",
                        log.deep_work && "Deep Work",
                        log.workout && "Workout",
                      ].filter(Boolean)
                    : [];

                  return (
                    <Tooltip key={dateStr}>
                      <TooltipTrigger asChild>
                        <div
                          className={`w-3 h-3 rounded-sm ${getColor(
                            rate
                          )} border border-border/20 hover:ring-2 hover:ring-primary/50 cursor-pointer transition-all`}
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <div className="text-xs">
                          <p className="font-semibold">
                            {format(day, "MMM d, yyyy")}
                          </p>
                          {completed.length > 0 ? (
                            <ul className="mt-1 space-y-0.5">
                              {completed.map((habit) => (
                                <li
                                  key={String(habit)}
                                  className="text-primary"
                                >
                                  ✓ {habit}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-muted-foreground mt-1">
                              No habits logged
                            </p>
                          )}
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-muted border border-border/20" />
            <div className="w-3 h-3 rounded-sm bg-primary/20 border border-border/20" />
            <div className="w-3 h-3 rounded-sm bg-primary/40 border border-border/20" />
            <div className="w-3 h-3 rounded-sm bg-primary/60 border border-border/20" />
            <div className="w-3 h-3 rounded-sm bg-primary border border-border/20" />
          </div>
          <span>More</span>
        </div>
      </TooltipProvider>
    </Card>
  );
}
