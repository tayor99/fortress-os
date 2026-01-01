"use client";

import { useEffect, useState } from "react";
import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
} from "date-fns";
import { Card } from "@/components/ui/card";

const TARGET_DATE = new Date("2026-09-01T00:00:00");

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const totalSeconds = differenceInSeconds(TARGET_DATE, now);

      if (totalSeconds <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = differenceInDays(TARGET_DATE, now);
      const hours = differenceInHours(TARGET_DATE, now) % 24;
      const minutes = differenceInMinutes(TARGET_DATE, now) % 60;
      const seconds = differenceInSeconds(TARGET_DATE, now) % 60;

      return { days, hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const totalDays = differenceInDays(TARGET_DATE, new Date("2026-01-01"));
  const daysElapsed = totalDays - timeLeft.days;
  const progressPercentage = (daysElapsed / totalDays) * 100;

  return (
    <Card className="border-primary/20 bg-card/50 backdrop-blur">
      <div className="p-8">
        {/* Title */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Mission Timeline
          </h2>
          <p className="text-sm text-muted-foreground">
            Departure Target: September 1, 2026
          </p>
        </div>

        {/* Countdown Display */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="bg-background/60 rounded-lg p-4 border border-border">
                <div className="text-4xl font-mono font-bold text-primary mb-1">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{progressPercentage.toFixed(1)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Motivational Text */}
        <div className="mt-6 text-center">
          <p className="text-sm font-medium text-primary">
            {timeLeft.days > 0
              ? "Keep Building. Stay Focused."
              : "The Time Has Come! 🚀"}
          </p>
        </div>
      </div>
    </Card>
  );
}
