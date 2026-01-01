"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { CountdownTimer } from "@/components/countdown-timer";
import { HabitHeatmap } from "@/components/habit-heatmap";
import { DailyLogModal } from "@/components/daily-log-modal";

export default function HomePage() {
  const [logModalOpen, setLogModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar onAddLog={() => setLogModalOpen(true)} />

      <main className="ml-64 mt-16 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Header */}
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Welcome to <span className="text-primary">Fortress OS</span>
            </h1>
            <p className="text-muted-foreground">
              Your personal command center for 2026 goals
            </p>
          </div>

          {/* Countdown Timer */}
          <CountdownTimer />

          {/* Habit Heatmap */}
          <HabitHeatmap />

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card/50">
              <div className="text-sm text-muted-foreground mb-1">
                Career Pipeline
              </div>
              <div className="text-3xl font-bold font-mono text-secondary">
                0
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Active Applications
              </div>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/50">
              <div className="text-sm text-muted-foreground mb-1">
                Japa Fund
              </div>
              <div className="text-3xl font-bold font-mono text-primary">
                $0
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                of $15,000 target
              </div>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/50">
              <div className="text-sm text-muted-foreground mb-1">
                Current Streak
              </div>
              <div className="text-3xl font-bold font-mono text-foreground">
                0
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Consecutive Days
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Daily Log Modal */}
      <DailyLogModal
        open={logModalOpen}
        onOpenChange={setLogModalOpen}
        onSuccess={() => {
          // Refresh heatmap or show success message
          window.location.reload();
        }}
      />
    </div>
  );
}
