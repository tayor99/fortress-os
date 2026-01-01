"use client";

import { useState, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { supabase, type JobApplication } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Briefcase } from "lucide-react";
import { JobCard } from "./job-card";
import { JobModal } from "./job-modal";

const STATUSES = [
  { id: "To Apply", label: "To Apply", color: "border-muted" },
  { id: "Applied", label: "Applied", color: "border-secondary/50" },
  { id: "Interviewing", label: "Interviewing", color: "border-primary/50" },
  { id: "Offer", label: "Offer", color: "border-primary" },
  { id: "Rejected", label: "Rejected", color: "border-destructive/50" },
] as const;

export function KanbanBoard() {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      const { data, error } = await supabase
        .from("job_applications")
        .select("*")
        .order("last_updated", { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDragEnd(result: DropResult) {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    const newStatus = destination.droppableId as JobApplication["status"];

    // Optimistic update
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === draggableId ? { ...job, status: newStatus } : job
      )
    );

    // Update in database
    try {
      const { error } = await supabase
        .from("job_applications")
        .update({ status: newStatus, last_updated: new Date().toISOString() })
        .eq("id", draggableId);

      if (error) throw error;
    } catch (error) {
      console.error("Error updating job status:", error);
      // Revert on error
      fetchJobs();
    }
  }

  function handleAddJob() {
    setSelectedJob(null);
    setModalOpen(true);
  }

  function handleEditJob(job: JobApplication) {
    setSelectedJob(job);
    setModalOpen(true);
  }

  function handleJobSaved() {
    fetchJobs();
    setModalOpen(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Job Applications Pipeline
          </h2>
          <p className="text-sm text-muted-foreground">
            Drag cards between columns to update status
          </p>
        </div>
        <Button
          onClick={handleAddJob}
          className="bg-secondary hover:bg-secondary/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Application
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-5 gap-4">
          {STATUSES.map((status) => {
            const columnJobs = jobs.filter((job) => job.status === status.id);

            return (
              <div key={status.id} className="flex flex-col">
                {/* Column Header */}
                <div
                  className={`p-3 rounded-t-lg border-t-2 ${status.color} bg-card/50`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-foreground">
                      {status.label}
                    </h3>
                    <span className="text-xs text-muted-foreground font-mono">
                      {columnJobs.length}
                    </span>
                  </div>
                </div>

                {/* Droppable Area */}
                <Droppable droppableId={status.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`min-h-[500px] p-2 space-y-2 bg-card/20 rounded-b-lg border border-t-0 ${
                        snapshot.isDraggingOver ? "bg-accent/10" : ""
                      }`}
                    >
                      {columnJobs.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                          <Briefcase className="h-8 w-8 text-muted-foreground/50 mb-2" />
                          <p className="text-xs text-muted-foreground">
                            No applications
                          </p>
                        </div>
                      ) : (
                        columnJobs.map((job, index) => (
                          <Draggable
                            key={job.id}
                            draggableId={job.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <JobCard
                                  job={job}
                                  isDragging={snapshot.isDragging}
                                  onEdit={() => handleEditJob(job)}
                                />
                              </div>
                            )}
                          </Draggable>
                        ))
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>

      <JobModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        job={selectedJob}
        onSaved={handleJobSaved}
      />
    </div>
  );
}
