"use client";

import { useState, useEffect } from "react";
import { supabase, type VisaChecklistItem } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Calendar, CheckCircle2 } from "lucide-react";
import { VisaItemModal } from "./visa-item-modal";
import { format } from "date-fns";

export function VisaChecklist() {
  const [items, setItems] = useState<VisaChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<VisaChecklistItem | null>(
    null
  );

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const { data, error } = await supabase
        .from("visa_checklist")
        .select("*")
        .order("country", { ascending: true })
        .order("completed", { ascending: true })
        .order("created_at", { ascending: true });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error("Error fetching visa checklist:", error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleCompleted(item: VisaChecklistItem) {
    try {
      const { error } = await supabase
        .from("visa_checklist")
        .update({
          completed: !item.completed,
          status: !item.completed ? "Approved" : item.status,
        })
        .eq("id", item.id);

      if (error) throw error;
      fetchItems();
    } catch (error) {
      console.error("Error toggling completion:", error);
    }
  }

  function handleAddItem() {
    setSelectedItem(null);
    setModalOpen(true);
  }

  function handleEditItem(item: VisaChecklistItem) {
    setSelectedItem(item);
    setModalOpen(true);
  }

  // Group items by country
  const itemsByCountry = items.reduce((acc, item) => {
    if (!acc[item.country]) {
      acc[item.country] = [];
    }
    acc[item.country].push(item);
    return acc;
  }, {} as Record<string, VisaChecklistItem[]>);

  const getStatusColor = (status: VisaChecklistItem["status"]) => {
    switch (status) {
      case "Approved":
        return "bg-primary/20 text-primary";
      case "Submitted":
        return "bg-secondary/20 text-secondary";
      case "In Progress":
        return "bg-accent/20 text-foreground";
      case "Rejected":
        return "bg-destructive/20 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Loading checklist...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Visa & Document Checklist
          </h2>
          <p className="text-sm text-muted-foreground">
            Track your immigration paperwork and requirements
          </p>
        </div>
        <Button
          onClick={handleAddItem}
          className="bg-primary hover:bg-primary/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      {items.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No checklist items yet</p>
          <Button
            onClick={handleAddItem}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Item
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(itemsByCountry).map(([country, countryItems]) => {
            const completed = countryItems.filter((i) => i.completed).length;
            const total = countryItems.length;
            const progress = (completed / total) * 100;

            return (
              <Card key={country} className="p-6">
                {/* Country Header */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-foreground">
                      {country}
                    </h3>
                    <span className="text-sm text-muted-foreground font-mono">
                      {completed}/{total} completed
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                {/* Checklist Items */}
                <div className="space-y-3">
                  {countryItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleEditItem(item)}
                      className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-accent/50 cursor-pointer transition-colors"
                    >
                      {/* Checkbox */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompleted(item);
                        }}
                        className="mt-0.5"
                      >
                        {item.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-primary fill-current" />
                        ) : (
                          <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                        )}
                      </button>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4
                            className={`font-semibold text-sm ${
                              item.completed
                                ? "line-through text-muted-foreground"
                                : "text-foreground"
                            }`}
                          >
                            {item.item_name}
                          </h4>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </div>

                        {item.description && (
                          <p className="text-xs text-muted-foreground mb-2">
                            {item.description}
                          </p>
                        )}

                        {item.deadline && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>
                              Due:{" "}
                              {format(new Date(item.deadline), "MMM d, yyyy")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <VisaItemModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        item={selectedItem}
        onSaved={fetchItems}
      />
    </div>
  );
}
