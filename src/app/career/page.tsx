"use client";

import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { KanbanBoard } from "@/components/career/kanban-board";

export default function CareerPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="max-w-[1600px] mx-auto">
          <KanbanBoard />
        </div>
      </main>
    </div>
  );
}
