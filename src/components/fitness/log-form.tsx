"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LogFormProps {
  onLogAdded: () => void;
}

export function LogForm({ onLogAdded }: LogFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    week_start_date: "",
    body_weight_kg: "",
    max_pushups: "",
    max_skip_time_sec: "",
    squat_50kg_reps: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("fitness_logs").insert([
        {
          week_start_date: formData.week_start_date,
          body_weight_kg: formData.body_weight_kg
            ? parseFloat(formData.body_weight_kg)
            : null,
          max_pushups: formData.max_pushups
            ? parseInt(formData.max_pushups)
            : null,
          max_skip_time_sec: formData.max_skip_time_sec
            ? parseInt(formData.max_skip_time_sec)
            : null,
          squat_50kg_reps: formData.squat_50kg_reps
            ? parseInt(formData.squat_50kg_reps)
            : null,
        },
      ]);

      if (error) throw error;

      // Reset form
      setFormData({
        week_start_date: "",
        body_weight_kg: "",
        max_pushups: "",
        max_skip_time_sec: "",
        squat_50kg_reps: "",
      });

      onLogAdded();
    } catch (error) {
      console.error("Error adding log:", error);
      alert("Failed to add log. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Default to current week's Monday
  function getDefaultDate() {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1); // Adjust if Sunday
    const monday = new Date(today.setDate(diff));
    return monday.toISOString().split("T")[0];
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Week Start Date */}
        <div className="space-y-2">
          <Label htmlFor="week_date">Week Start Date *</Label>
          <Input
            id="week_date"
            type="date"
            value={formData.week_start_date || getDefaultDate()}
            onChange={(e) =>
              setFormData({ ...formData, week_start_date: e.target.value })
            }
            required
          />
        </div>

        {/* Body Weight */}
        <div className="space-y-2">
          <Label htmlFor="weight">Body Weight (kg)</Label>
          <Input
            id="weight"
            type="number"
            step="0.1"
            value={formData.body_weight_kg}
            onChange={(e) =>
              setFormData({ ...formData, body_weight_kg: e.target.value })
            }
            placeholder="75.5"
          />
        </div>

        {/* Max Pushups */}
        <div className="space-y-2">
          <Label htmlFor="pushups">Max Pushups</Label>
          <Input
            id="pushups"
            type="number"
            value={formData.max_pushups}
            onChange={(e) =>
              setFormData({ ...formData, max_pushups: e.target.value })
            }
            placeholder="50"
          />
        </div>

        {/* Skip Time */}
        <div className="space-y-2">
          <Label htmlFor="skip">Skip Time (seconds)</Label>
          <Input
            id="skip"
            type="number"
            value={formData.max_skip_time_sec}
            onChange={(e) =>
              setFormData({ ...formData, max_skip_time_sec: e.target.value })
            }
            placeholder="120"
          />
        </div>

        {/* Squat Reps */}
        <div className="space-y-2">
          <Label htmlFor="squats">Squat Reps (50kg)</Label>
          <Input
            id="squats"
            type="number"
            value={formData.squat_50kg_reps}
            onChange={(e) =>
              setFormData({ ...formData, squat_50kg_reps: e.target.value })
            }
            placeholder="20"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-primary/90"
        >
          {loading ? "Saving..." : "Add Log"}
        </Button>
      </div>
    </form>
  );
}
