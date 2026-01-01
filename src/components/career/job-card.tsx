"use client";

import { format } from "date-fns";
import { type JobApplication } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Building2, DollarSign, Calendar, ExternalLink } from "lucide-react";

interface JobCardProps {
  job: JobApplication;
  isDragging?: boolean;
  onEdit: () => void;
}

export function JobCard({ job, isDragging, onEdit }: JobCardProps) {
  return (
    <Card
      onClick={onEdit}
      className={`p-3 cursor-pointer transition-all hover:shadow-md ${
        isDragging ? "shadow-lg shadow-primary/20 rotate-2" : ""
      }`}
    >
      <div className="space-y-2">
        {/* Company Name */}
        <div className="flex items-start gap-2">
          <Building2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-foreground truncate">
              {job.company_name}
            </h4>
            <p className="text-xs text-muted-foreground truncate">
              {job.role_title}
            </p>
          </div>
        </div>

        {/* Salary Range */}
        {job.salary_range && (
          <div className="flex items-center gap-2 text-xs text-primary">
            <DollarSign className="h-3 w-3" />
            <span className="font-mono">{job.salary_range}</span>
          </div>
        )}

        {/* Last Updated */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>{format(new Date(job.last_updated), "MMM d, yyyy")}</span>
        </div>

        {/* Application Link */}
        {job.link && (
          <div className="flex items-center gap-1 text-xs text-secondary">
            <ExternalLink className="h-3 w-3" />
            <span className="truncate">Link</span>
          </div>
        )}
      </div>
    </Card>
  );
}
