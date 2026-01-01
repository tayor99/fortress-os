"use client";

import { useState } from "react";
import { supabase, type SchoolApplication } from "@/lib/supabase";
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

interface SchoolModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  school: SchoolApplication | null;
  onSaved: () => void;
}

const STATUSES: SchoolApplication["status"][] = [
  "Researching",
  "Applying",
  "Applied",
  "Accepted",
  "Rejected",
  "Enrolled",
];

export function SchoolModal({
  open,
  onOpenChange,
  school,
  onSaved,
}: SchoolModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<SchoolApplication>>({
    school_name: school?.school_name || "",
    program: school?.program || "",
    country: school?.country || "",
    status: school?.status || "Researching",
    deadline: school?.deadline || "",
    tuition_usd: school?.tuition_usd || null,
    application_link: school?.application_link || "",
    notes: school?.notes || "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (school) {
        // Update existing
        const { error } = await supabase
          .from("school_applications")
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq("id", school.id);

        if (error) throw error;
      } else {
        // Create new
        const { error } = await supabase
          .from("school_applications")
          .insert([formData]);

        if (error) throw error;
      }

      onSaved();
    } catch (error) {
      console.error("Error saving school:", error);
      alert("Failed to save. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!school) return;
    if (!confirm("Are you sure you want to delete this school application?"))
      return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from("school_applications")
        .delete()
        .eq("id", school.id);

      if (error) throw error;
      onSaved();
    } catch (error) {
      console.error("Error deleting school:", error);
      alert("Failed to delete. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {school ? "Edit School Application" : "New School Application"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* School Name */}
          <div className="space-y-2">
            <Label htmlFor="school">School/University Name *</Label>
            <Input
              id="school"
              value={formData.school_name}
              onChange={(e) =>
                setFormData({ ...formData, school_name: e.target.value })
              }
              placeholder="e.g., University of Toronto"
              required
            />
          </div>

          {/* Program */}
          <div className="space-y-2">
            <Label htmlFor="program">Program *</Label>
            <Input
              id="program"
              value={formData.program}
              onChange={(e) =>
                setFormData({ ...formData, program: e.target.value })
              }
              placeholder="e.g., MSc Computer Science"
              required
            />
          </div>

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

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: SchoolApplication["status"]) =>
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

          <div className="grid grid-cols-2 gap-4">
            {/* Deadline */}
            <div className="space-y-2">
              <Label htmlFor="deadline">Application Deadline</Label>
              <Input
                id="deadline"
                type="date"
                value={formData.deadline || ""}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
              />
            </div>

            {/* Tuition */}
            <div className="space-y-2">
              <Label htmlFor="tuition">Tuition (USD)</Label>
              <Input
                id="tuition"
                type="number"
                value={formData.tuition_usd || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tuition_usd: parseFloat(e.target.value) || null,
                  })
                }
                placeholder="15000"
              />
            </div>
          </div>

          {/* Application Link */}
          <div className="space-y-2">
            <Label htmlFor="link">Application Link (Optional)</Label>
            <Input
              id="link"
              type="url"
              value={formData.application_link || ""}
              onChange={(e) =>
                setFormData({ ...formData, application_link: e.target.value })
              }
              placeholder="https://..."
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes || ""}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="Requirements, contacts, important dates..."
              rows={3}
            />
          </div>

          <DialogFooter className="gap-2">
            {school && (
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
              className="bg-secondary hover:bg-secondary/90"
            >
              {loading ? "Saving..." : school ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
