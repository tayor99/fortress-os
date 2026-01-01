"use client";

import { useState, useEffect } from "react";
import { supabase, type MonthlyFinance } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Plus, DollarSign, TrendingUp, ArrowRightLeft } from "lucide-react";
import { format } from "date-fns";

export function FinanceTracker() {
  const [finances, setFinances] = useState<MonthlyFinance[]>([]);
  const [loading, setLoading] = useState(true);
  const [ngnAmount, setNgnAmount] = useState("");
  const [usdAmount, setUsdAmount] = useState("");
  const [conversionRate, setConversionRate] = useState(1500); // Default ₦1500/$1

  useEffect(() => {
    fetchFinances();
  }, []);

  async function fetchFinances() {
    try {
      const { data, error } = await supabase
        .from("monthly_finance")
        .select("*")
        .order("month", { ascending: false });

      if (error) throw error;
      setFinances(data || []);
    } catch (error) {
      console.error("Error fetching finances:", error);
    } finally {
      setLoading(false);
    }
  }

  // Calculate total savings
  const totalSavings = finances.length > 0 ? finances[0].saved_usd : 0;
  const savingsGoal = 15000;
  const savingsProgress = Math.min((totalSavings / savingsGoal) * 100, 100);

  // Currency converter
  function handleNgnChange(value: string) {
    setNgnAmount(value);
    const ngn = parseFloat(value) || 0;
    setUsdAmount((ngn / conversionRate).toFixed(2));
  }

  function handleUsdChange(value: string) {
    setUsdAmount(value);
    const usd = parseFloat(value) || 0;
    setNgnAmount((usd * conversionRate).toFixed(2));
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Loading finances...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Financial Progress
        </h2>
        <p className="text-sm text-muted-foreground">
          Track your savings toward your relocation goal
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Savings Gauge */}
        <Card className="p-8 border-primary/20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Savings</p>
                <p className="text-3xl font-bold font-mono text-primary">
                  ${totalSavings.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress to Goal</span>
                <span className="font-mono text-foreground">
                  {savingsProgress.toFixed(1)}%
                </span>
              </div>
              <Progress value={savingsProgress} className="h-4" />
              <p className="text-xs text-muted-foreground text-right">
                Goal: ${savingsGoal.toLocaleString()}
              </p>
            </div>

            {savingsProgress < 100 && (
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  You need{" "}
                  <span className="font-semibold text-primary font-mono">
                    ${(savingsGoal - totalSavings).toLocaleString()}
                  </span>{" "}
                  more to reach your goal
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Currency Converter */}
        <Card className="p-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-secondary/10">
                <ArrowRightLeft className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Currency Converter
                </p>
                <p className="text-xs text-muted-foreground">
                  Rate: ₦{conversionRate}/$1
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* NGN Input */}
              <div className="space-y-2">
                <Label htmlFor="ngn">Nigerian Naira (₦)</Label>
                <Input
                  id="ngn"
                  type="number"
                  value={ngnAmount}
                  onChange={(e) => handleNgnChange(e.target.value)}
                  placeholder="0"
                  className="text-lg font-mono"
                />
              </div>

              {/* USD Input */}
              <div className="space-y-2">
                <Label htmlFor="usd">US Dollars ($)</Label>
                <Input
                  id="usd"
                  type="number"
                  value={usdAmount}
                  onChange={(e) => handleUsdChange(e.target.value)}
                  placeholder="0"
                  className="text-lg font-mono"
                />
              </div>

              {/* Conversion Rate Setter */}
              <div className="space-y-2">
                <Label htmlFor="rate">Exchange Rate (₦/$1)</Label>
                <Input
                  id="rate"
                  type="number"
                  value={conversionRate}
                  onChange={(e) => {
                    setConversionRate(parseFloat(e.target.value) || 1500);
                    // Recalculate
                    if (ngnAmount) handleNgnChange(ngnAmount);
                  }}
                  className="text-sm font-mono"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Monthly Finance History */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              Monthly Finance History
            </h3>
          </div>
          <Button className="bg-primary hover:bg-primary/90" size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Entry
          </Button>
        </div>

        {finances.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No finance entries yet</p>
            <p className="text-sm mt-1">
              Add your first monthly entry to start tracking
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Month
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Income (₦)
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Income ($)
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Saved (₦)
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Saved ($)
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Readiness
                  </th>
                </tr>
              </thead>
              <tbody>
                {finances.map((finance) => (
                  <tr
                    key={finance.id}
                    className="border-b border-border/50 hover:bg-accent/50"
                  >
                    <td className="py-3 px-4 text-sm text-foreground">
                      {format(new Date(finance.month), "MMMM yyyy")}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-mono text-muted-foreground">
                      ₦{finance.income_naira.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-mono text-foreground">
                      ${finance.income_usd.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-mono text-muted-foreground">
                      ₦{finance.saved_naira.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-mono text-primary font-semibold">
                      ${finance.saved_usd.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-sm font-mono text-foreground">
                        {finance.visa_readiness_score}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
