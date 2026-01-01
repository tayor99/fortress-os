"use client";

import { useState } from "react";
import { supabase, type JobApplication } from "@/lib/supabase";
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

interface JobModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: JobApplication | null;
  onSaved: () => void;
}

const STATUSES: JobApplication["status"][] = [
  "To Apply",
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected",
];

export function JobModal({ open, onOpenChange, job, onSaved }: JobModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<JobApplication>>({
    company_name: job?.company_name || "",
    role_title: job?.role_title || "",
    status: job?.status || "To Apply",
    salary_range: job?.salary_range || "",
    link: job?.link || "",
    notes: job?.notes || "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (job) {
        // Update existing
        const { error } = await supabase
          .from("job_applications")
          .update({
            ...formData,
            last_updated: new Date().toISOString(),
          })
          .eq("id", job.id);

        if (error) throw error;
      } else {
        // Create new
        const { error } = await supabase.from("job_applications").insert([
          {
            ...formData,
            last_updated: new Date().toISOString(),
          },
        ]);

        if (error) throw error;
      }

      onSaved();
    } catch (error) {
      console.error("Error saving job:", error);
      alert("Failed to save. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!job) return;
    if (!confirm("Are you sure you want to delete this application?")) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from("job_applications")
        .delete()
        .eq("id", job.id);

      if (error) throw error;
      onSaved();
    } catch (error) {
      console.error("Error deleting job:", error);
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
            {job ? "Edit Application" : "New Application"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Company Name */}
          <div className="space-y-2">
            <Label htmlFor="company">Company Name *</Label>
            <Input
              id="company"
              value={formData.company_name}
              onChange={(e) =>
                setFormData({ ...formData, company_name: e.target.value })
              }
              placeholder="e.g., Google, Microsoft"
              required
            />
          </div>

          {/* Role Title */}
          <div className="space-y-2">
            <Label htmlFor="role">Role Title *</Label>
            <Input
              id="role"
              value={formData.role_title}
              onChange={(e) =>
                setFormData({ ...formData, role_title: e.target.value })
              }
              placeholder="e.g., Senior Software Engineer"
              required
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: JobApplication["status"]) =>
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

          {/* Salary Range */}
          <div className="space-y-2">
            <Label htmlFor="salary">Salary Range (Optional)</Label>
            <Input
              id="salary"
              value={formData.salary_range || ""}
              onChange={(e) =>
                setFormData({ ...formData, salary_range: e.target.value })
              }
              placeholder="e.g., $120k - $150k"
            />
          </div>

          {/* Application Link */}
          <div className="space-y-2">
            <Label htmlFor="link">Application Link (Optional)</Label>
            <Input
              id="link"
              type="url"
              value={formData.link || ""}
              onChange={(e) =>
                setFormData({ ...formData, link: e.target.value })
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
              placeholder="Add any additional details..."
              rows={3}
            />
          </div>

          <DialogFooter className="gap-2">
            {job && (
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
              {loading ? "Saving..." : job ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
