"use client";

import { useState } from "react";
import { supabase, type Country } from "@/lib/supabase";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface CountryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  country: Country | null;
  onSaved: () => void;
}

export function CountryModal({
  open,
  onOpenChange,
  country,
  onSaved,
}: CountryModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Country>>({
    name: country?.name || "",
    pros: country?.pros || "",
    cons: country?.cons || "",
    cost_of_living_usd: country?.cost_of_living_usd || null,
    visa_difficulty: country?.visa_difficulty || null,
    notes: country?.notes || "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (country) {
        // Update
        const { error } = await supabase
          .from("countries")
          .update(formData)
          .eq("id", country.id);

        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase.from("countries").insert([formData]);

        if (error) throw error;
      }

      onSaved();
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving country:", error);
      alert("Failed to save. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {country ? "Edit Country" : "Add New Country"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Country Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Country Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Canada"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Cost of Living */}
            <div className="space-y-2">
              <Label htmlFor="cost">Cost of Living (USD/month)</Label>
              <Input
                id="cost"
                type="number"
                value={formData.cost_of_living_usd || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    cost_of_living_usd: parseFloat(e.target.value) || null,
                  })
                }
                placeholder="2000"
              />
            </div>

            {/* Visa Difficulty */}
            <div className="space-y-2">
              <Label htmlFor="visa">Visa Difficulty (1-10)</Label>
              <Input
                id="visa"
                type="number"
                min="1"
                max="10"
                value={formData.visa_difficulty || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    visa_difficulty: parseInt(e.target.value) || null,
                  })
                }
                placeholder="5"
              />
            </div>
          </div>

          {/* Pros */}
          <div className="space-y-2">
            <Label htmlFor="pros">Pros</Label>
            <Textarea
              id="pros"
              value={formData.pros || ""}
              onChange={(e) =>
                setFormData({ ...formData, pros: e.target.value })
              }
              placeholder="List the advantages..."
              rows={3}
            />
          </div>

          {/* Cons */}
          <div className="space-y-2">
            <Label htmlFor="cons">Cons</Label>
            <Textarea
              id="cons"
              value={formData.cons || ""}
              onChange={(e) =>
                setFormData({ ...formData, cons: e.target.value })
              }
              placeholder="List the disadvantages..."
              rows={3}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes || ""}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="Any other research notes..."
              rows={2}
            />
          </div>

          <DialogFooter>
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
              className="bg-primary hover:bg-primary/90"
            >
              {loading ? "Saving..." : country ? "Update" : "Add Country"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
