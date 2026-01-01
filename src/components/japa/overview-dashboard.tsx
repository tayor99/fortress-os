"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DollarSign, GraduationCap, FileText, TrendingUp } from "lucide-react";

export function OverviewDashboard() {
  const [stats, setStats] = useState({
    totalSavings: 0,
    savingsGoal: 15000,
    schoolsAccepted: 0,
    schoolsTotal: 0,
    visaItemsCompleted: 0,
    visaItemsTotal: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      // Fetch finance data
      const { data: financeData } = await supabase
        .from("monthly_finance")
        .select("saved_usd")
        .order("month", { ascending: false })
        .limit(1)
        .single();

      // Fetch school applications
      const { data: schools, count: totalSchools } = await supabase
        .from("school_applications")
        .select("*", { count: "exact" });

      const acceptedSchools =
        schools?.filter(
          (s) => s.status === "Accepted" || s.status === "Enrolled"
        ).length || 0;

      // Fetch visa checklist
      const { data: visaItems, count: totalVisa } = await supabase
        .from("visa_checklist")
        .select("*", { count: "exact" });

      const completedVisa = visaItems?.filter((v) => v.completed).length || 0;

      setStats({
        totalSavings: financeData?.saved_usd || 0,
        savingsGoal: 15000,
        schoolsAccepted: acceptedSchools,
        schoolsTotal: totalSchools || 0,
        visaItemsCompleted: completedVisa,
        visaItemsTotal: totalVisa || 0,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  }

  // Calculate relocation readiness (0-100%)
  const financeProgress = Math.min(
    (stats.totalSavings / stats.savingsGoal) * 100,
    100
  );
  const schoolProgress =
    stats.schoolsTotal > 0
      ? (stats.schoolsAccepted / stats.schoolsTotal) * 100
      : 0;
  const visaProgress =
    stats.visaItemsTotal > 0
      ? (stats.visaItemsCompleted / stats.visaItemsTotal) * 100
      : 0;

  // Weighted average: Finance 40%, Schools 30%, Visa 30%
  const overallReadiness = Math.round(
    financeProgress * 0.4 + schoolProgress * 0.3 + visaProgress * 0.3
  );

  return (
    <div className="space-y-6">
      {/* Overall Readiness Gauge */}
      <Card className="p-8 border-primary/20">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Relocation Readiness
          </h2>

          <div className="relative inline-flex items-center justify-center">
            <div className="text-6xl font-mono font-bold text-primary">
              {overallReadiness}%
            </div>
          </div>

          <Progress
            value={overallReadiness}
            className="h-3 w-full max-w-md mx-auto"
          />

          <p className="text-sm text-muted-foreground">
            {overallReadiness < 30 && "Just getting started. Keep building!"}
            {overallReadiness >= 30 &&
              overallReadiness < 60 &&
              "Making progress. Stay focused!"}
            {overallReadiness >= 60 &&
              overallReadiness < 90 &&
              "Almost there. Push harder!"}
            {overallReadiness >= 90 && "Ready to launch! 🚀"}
          </p>
        </div>
      </Card>

      {/* Breakdown Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Finance Progress */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Financial Progress
              </p>
              <p className="text-2xl font-bold font-mono text-primary">
                {financeProgress.toFixed(0)}%
              </p>
            </div>
          </div>
          <Progress value={financeProgress} className="h-2 mb-2" />
          <p className="text-xs text-muted-foreground">
            ${stats.totalSavings.toLocaleString()} / $
            {stats.savingsGoal.toLocaleString()}
          </p>
        </Card>

        {/* Schools Progress */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-secondary/10">
              <GraduationCap className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                School Applications
              </p>
              <p className="text-2xl font-bold font-mono text-secondary">
                {stats.schoolsAccepted}/{stats.schoolsTotal}
              </p>
            </div>
          </div>
          <Progress value={schoolProgress} className="h-2 mb-2" />
          <p className="text-xs text-muted-foreground">
            {stats.schoolsAccepted} accepted or enrolled
          </p>
        </Card>

        {/* Visa Progress */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-accent/10">
              <FileText className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Visa & Documents</p>
              <p className="text-2xl font-bold font-mono text-foreground">
                {stats.visaItemsCompleted}/{stats.visaItemsTotal}
              </p>
            </div>
          </div>
          <Progress value={visaProgress} className="h-2 mb-2" />
          <p className="text-xs text-muted-foreground">
            {stats.visaItemsCompleted} items completed
          </p>
        </Card>
      </div>

      {/* Next Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Suggested Next Actions
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {financeProgress < 50 && (
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>
                Focus on increasing monthly savings to reach your $15k goal
                faster
              </span>
            </li>
          )}
          {stats.schoolsTotal === 0 && (
            <li className="flex items-start gap-2">
              <span className="text-secondary">•</span>
              <span>
                Research and add target schools to your applications list
              </span>
            </li>
          )}
          {stats.visaItemsTotal === 0 && (
            <li className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <span>Create a visa checklist for your target countries</span>
            </li>
          )}
          {overallReadiness >= 70 && (
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>
                You're doing great! Start finalizing your relocation timeline
              </span>
            </li>
          )}
        </ul>
      </Card>
    </div>
  );
}
