"use client";

import { useState } from "react";
import { format } from "date-fns";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase, type DailyLog } from "@/lib/supabase";

interface DailyLogModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function DailyLogModal({
  open,
  onOpenChange,
  onSuccess,
}: DailyLogModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    no_phone_am: false,
    prayer_study: false,
    deep_work: false,
    workout: false,
    notes: "",
  });

  const habits = [
    { key: "no_phone_am" as const, label: "No Phone Before 8am", icon: "📵" },
    { key: "prayer_study" as const, label: "Prayer & Study", icon: "🙏" },
    { key: "deep_work" as const, label: "4h Deep Work", icon: "🎯" },
    { key: "workout" as const, label: "Workout Completed", icon: "💪" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const today = format(new Date(), "yyyy-MM-dd");

      // Upsert (insert or update if exists)
      const { error } = await supabase.from("daily_logs").upsert(
        {
          date: today,
          ...formData,
        },
        {
          onConflict: "date",
        }
      );

      if (error) throw error;

      // Reset form
      setFormData({
        no_phone_am: false,
        prayer_study: false,
        deep_work: false,
        workout: false,
        notes: "",
      });

      onSuccess?.();
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving daily log:", error);
      alert("Failed to save log. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Daily Log - {format(new Date(), "MMM d, yyyy")}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Habit Checkboxes */}
          <div className="space-y-3">
            {habits.map((habit) => (
              <label
                key={habit.key}
                className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-accent/50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={formData[habit.key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [habit.key]: e.target.checked })
                  }
                  className="w-5 h-5 rounded border-border text-primary focus:ring-primary focus:ring-offset-0"
                />
                <span className="text-2xl">{habit.icon}</span>
                <span className="font-medium text-foreground">
                  {habit.label}
                </span>
              </label>
            ))}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">
              Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              placeholder="How did today go? Any reflections..."
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? "Saving..." : "Save Log"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
