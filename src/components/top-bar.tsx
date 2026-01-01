"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopBarProps {
  onAddLog?: () => void;
}

export function TopBar({ onAddLog }: TopBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed left-64 right-0 top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-8">
        {/* Date and Time */}
        <div className="flex items-center gap-6">
          <div className="text-sm">
            <p className="font-semibold text-foreground">
              {format(currentTime, "EEEE, MMMM d, yyyy")}
            </p>
            <p className="text-xs text-muted-foreground font-mono">
              {format(currentTime, "HH:mm:ss")}
            </p>
          </div>
        </div>

        {/* Quick Action Button */}
        <Button
          onClick={onAddLog}
          className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Log
        </Button>
      </div>
    </header>
  );
}
