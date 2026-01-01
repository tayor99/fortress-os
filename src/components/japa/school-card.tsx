"use client";

import { format } from "date-fns";
import { type SchoolApplication } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { GraduationCap, DollarSign, Calendar, MapPin } from "lucide-react";

interface SchoolCardProps {
  school: SchoolApplication;
  isDragging?: boolean;
  onEdit: () => void;
}

export function SchoolCard({ school, isDragging, onEdit }: SchoolCardProps) {
  return (
    <Card
      onClick={onEdit}
      className={`p-3 cursor-pointer transition-all hover:shadow-md ${
        isDragging ? "shadow-lg shadow-primary/20 rotate-2" : ""
      }`}
    >
      <div className="space-y-2">
        {/* School Name */}
        <div className="flex items-start gap-2">
          <GraduationCap className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-foreground truncate">
              {school.school_name}
            </h4>
            <p className="text-xs text-muted-foreground truncate">
              {school.program}
            </p>
          </div>
        </div>

        {/* Country */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{school.country}</span>
        </div>

        {/* Tuition */}
        {school.tuition_usd && (
          <div className="flex items-center gap-2 text-xs text-primary">
            <DollarSign className="h-3 w-3" />
            <span className="font-mono">
              ${school.tuition_usd.toLocaleString()}
            </span>
          </div>
        )}

        {/* Deadline */}
        {school.deadline && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>Due: {format(new Date(school.deadline), "MMM d, yyyy")}</span>
          </div>
        )}
      </div>
    </Card>
  );
}
