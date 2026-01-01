"use client";

import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OverviewDashboard } from "@/components/japa/overview-dashboard";
import { SchoolKanban } from "@/components/japa/school-kanban";
import { CountryComparison } from "@/components/japa/country-comparison";
import { VisaChecklist } from "@/components/japa/visa-checklist";
import { FinanceTracker } from "@/components/japa/finance-tracker";

export default function JapaFundPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="max-w-[1600px] mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Japa Fund{" "}
              <span className="text-primary">Relocation Command Center</span>
            </h1>
            <p className="text-muted-foreground">
              Track your journey: Schools • Countries • Visa • Finances
            </p>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="schools">Schools</TabsTrigger>
              <TabsTrigger value="countries">Countries</TabsTrigger>
              <TabsTrigger value="visa">Visa & Docs</TabsTrigger>
              <TabsTrigger value="finance">Finances</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <OverviewDashboard />
            </TabsContent>

            <TabsContent value="schools">
              <SchoolKanban />
            </TabsContent>

            <TabsContent value="countries">
              <CountryComparison />
            </TabsContent>

            <TabsContent value="visa">
              <VisaChecklist />
            </TabsContent>

            <TabsContent value="finance">
              <FinanceTracker />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
