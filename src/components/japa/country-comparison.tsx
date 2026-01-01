"use client";

import { useState, useEffect } from "react";
import { supabase, type Country } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Star, Pencil, Trash2 } from "lucide-react";
import { CountryModal } from "./country-modal";

export function CountryComparison() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  useEffect(() => {
    fetchCountries();
  }, []);

  async function fetchCountries() {
    try {
      const { data, error } = await supabase
        .from("countries")
        .select("*")
        .order("is_shortlisted", { ascending: false })
        .order("name", { ascending: true });

      if (error) throw error;
      setCountries(data || []);
    } catch (error) {
      console.error("Error fetching countries:", error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleShortlist(country: Country) {
    try {
      const { error } = await supabase
        .from("countries")
        .update({ is_shortlisted: !country.is_shortlisted })
        .eq("id", country.id);

      if (error) throw error;
      fetchCountries();
    } catch (error) {
      console.error("Error toggling shortlist:", error);
    }
  }

  async function handleDelete(country: Country) {
    if (!confirm(`Delete ${country.name} from your list?`)) return;

    try {
      const { error } = await supabase
        .from("countries")
        .delete()
        .eq("id", country.id);

      if (error) throw error;
      fetchCountries();
    } catch (error) {
      console.error("Error deleting country:", error);
    }
  }

  function handleAddCountry() {
    setSelectedCountry(null);
    setModalOpen(true);
  }

  function handleEditCountry(country: Country) {
    setSelectedCountry(country);
    setModalOpen(true);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Loading countries...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Country Comparison
          </h2>
          <p className="text-sm text-muted-foreground">
            Research and compare your destination options
          </p>
        </div>
        <Button
          onClick={handleAddCountry}
          className="bg-primary hover:bg-primary/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Country
        </Button>
      </div>

      {countries.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No countries added yet</p>
          <Button
            onClick={handleAddCountry}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Country
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {countries.map((country) => (
            <Card key={country.id} className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                  {/* Header */}
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-foreground">
                      {country.name}
                    </h3>
                    {country.is_shortlisted && (
                      <Badge className="bg-primary/20 text-primary">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        Shortlisted
                      </Badge>
                    )}
                  </div>

                  {/* Stats Row */}
                  <div className="flex gap-6 text-sm">
                    {country.cost_of_living_usd && (
                      <div>
                        <span className="text-muted-foreground">
                          Cost of Living:{" "}
                        </span>
                        <span className="font-mono text-primary">
                          ${country.cost_of_living_usd.toLocaleString()}/mo
                        </span>
                      </div>
                    )}
                    {country.visa_difficulty && (
                      <div>
                        <span className="text-muted-foreground">
                          Visa Difficulty:{" "}
                        </span>
                        <span className="font-semibold">
                          {country.visa_difficulty}/10
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Pros and Cons */}
                  <div className="grid grid-cols-2 gap-4">
                    {country.pros && (
                      <div>
                        <p className="text-sm font-semibold text-primary mb-1">
                          Pros
                        </p>
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {country.pros}
                        </p>
                      </div>
                    )}
                    {country.cons && (
                      <div>
                        <p className="text-sm font-semibold text-destructive mb-1">
                          Cons
                        </p>
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {country.cons}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  {country.notes && (
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">
                        Notes
                      </p>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {country.notes}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleShortlist(country)}
                  >
                    <Star
                      className={`h-4 w-4 ${
                        country.is_shortlisted
                          ? "fill-current text-primary"
                          : ""
                      }`}
                    />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditCountry(country)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(country)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <CountryModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        country={selectedCountry}
        onSaved={fetchCountries}
      />
    </div>
  );
}
