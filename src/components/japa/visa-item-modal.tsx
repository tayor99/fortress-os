"use client";

import { useState } from "react";
import { supabase, type VisaChecklistItem } from "@/lib/supabase";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2 } from "lucide-react";

interface VisaItemModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: VisaChecklistItem | null;
  onSaved: () => void;
}

const STATUSES: VisaChecklistItem["status"][] = [
  "Not Started",
  "In Progress",
  "Submitted",
  "Approved",
  "Rejected",
];

export function VisaItemModal({
  open,
  onOpenChange,
  item,
  onSaved,
}: VisaItemModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<VisaChecklistItem>>({
    country: item?.country || "",
    item_name: item?.item_name || "",
    description: item?.description || "",
    status: item?.status || "Not Started",
    deadline: item?.deadline || "",
    notes: item?.notes || "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (item) {
        const { error } = await supabase
          .from("visa_checklist")
          .update({ ...formData, updated_at: new Date().toISOString() })
          .eq("id", item.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("visa_checklist")
          .insert([formData]);

        if (error) throw error;
      }

      onSaved();
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!item) return;
    if (!confirm("Delete this checklist item?")) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from("visa_checklist")
        .delete()
        .eq("id", item.id);

      if (error) throw error;
      onSaved();
      onOpenChange(false);
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {item ? "Edit Checklist Item" : "New Checklist Item"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Country */}
          <div className="space-y-2">
            <Label htmlFor="country">Country *</Label>
            <Input
              id="country"
              value={formData.country}
              onChange={(e) =>
                setFormData({ ...formData, country: e.target.value })
              }
              placeholder="e.g., Canada"
              required
            />
          </div>

          {/* Item Name */}
          <div className="space-y-2">
            <Label htmlFor="item">Item Name *</Label>
            <Input
              id="item"
              value={formData.item_name}
              onChange={(e) =>
                setFormData({ ...formData, item_name: e.target.value })
              }
              placeholder="e.g., Passport Photos"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Details about this requirement..."
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: VisaChecklistItem["status"]) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Deadline */}
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                value={formData.deadline || ""}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes || ""}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="Additional notes..."
              rows={2}
            />
          </div>

          <DialogFooter className="gap-2">
            {item && (
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
                disabled={loading}
                className="mr-auto"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            )}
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
              {loading ? "Saving..." : item ? "Update" : "Add Item"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
