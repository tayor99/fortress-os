"use client";

import { useState, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { supabase, type SchoolApplication } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, GraduationCap } from "lucide-react";
import { SchoolCard } from "./school-card";
import { SchoolModal } from "./school-modal";

const STATUSES = [
  { id: "Researching", label: "Researching", color: "border-muted" },
  { id: "Applying", label: "Applying", color: "border-secondary/50" },
  { id: "Applied", label: "Applied", color: "border-secondary" },
  { id: "Accepted", label: "Accepted", color: "border-primary" },
  { id: "Rejected", label: "Rejected", color: "border-destructive/50" },
  { id: "Enrolled", label: "Enrolled", color: "border-primary" },
] as const;

export function SchoolKanban() {
  const [schools, setSchools] = useState<SchoolApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSchool, setSelectedSchool] =
    useState<SchoolApplication | null>(null);

  useEffect(() => {
    fetchSchools();
  }, []);

  async function fetchSchools() {
    try {
      const { data, error } = await supabase
        .from("school_applications")
        .select("*")
        .order("updated_at", { ascending: false });

      if (error) throw error;
      setSchools(data || []);
    } catch (error) {
      console.error("Error fetching schools:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDragEnd(result: DropResult) {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    const newStatus = destination.droppableId as SchoolApplication["status"];

    // Optimistic update
    setSchools((prevSchools) =>
      prevSchools.map((school) =>
        school.id === draggableId ? { ...school, status: newStatus } : school
      )
    );

    // Update in database
    try {
      const { error } = await supabase
        .from("school_applications")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", draggableId);

      if (error) throw error;
    } catch (error) {
      console.error("Error updating school status:", error);
      fetchSchools();
    }
  }

  function handleAddSchool() {
    setSelectedSchool(null);
    setModalOpen(true);
  }

  function handleEditSchool(school: SchoolApplication) {
    setSelectedSchool(school);
    setModalOpen(true);
  }

  function handleSchoolSaved() {
    fetchSchools();
    setModalOpen(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Loading schools...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            School Applications
          </h2>
          <p className="text-sm text-muted-foreground">
            Track your university applications from research to enrollment
          </p>
        </div>
        <Button
          onClick={handleAddSchool}
          className="bg-secondary hover:bg-secondary/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add School
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-6 gap-4">
          {STATUSES.map((status) => {
            const columnSchools = schools.filter(
              (school) => school.status === status.id
            );

            return (
              <div key={status.id} className="flex flex-col">
                {/* Column Header */}
                <div
                  className={`p-3 rounded-t-lg border-t-2 ${status.color} bg-card/50`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-xs text-foreground">
                      {status.label}
                    </h3>
                    <span className="text-xs text-muted-foreground font-mono">
                      {columnSchools.length}
                    </span>
                  </div>
                </div>

                {/* Droppable Area */}
                <Droppable droppableId={status.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`min-h-[400px] p-2 space-y-2 bg-card/20 rounded-b-lg border border-t-0 ${
                        snapshot.isDraggingOver ? "bg-accent/10" : ""
                      }`}
                    >
                      {columnSchools.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-6 text-center">
                          <GraduationCap className="h-6 w-6 text-muted-foreground/50 mb-2" />
                          <p className="text-xs text-muted-foreground">
                            No schools
                          </p>
                        </div>
                      ) : (
                        columnSchools.map((school, index) => (
                          <Draggable
                            key={school.id}
                            draggableId={school.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <SchoolCard
                                  school={school}
                                  isDragging={snapshot.isDragging}
                                  onEdit={() => handleEditSchool(school)}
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

      <SchoolModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        school={selectedSchool}
        onSaved={handleSchoolSaved}
      />
    </div>
  );
}
