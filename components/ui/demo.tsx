"use client";

import React from "react";
import { Calendar, Code, FileText, User, Clock, Layout, Server, Wrench, Palette } from "lucide-react";
import RadialOrbitalTimeline, { TimelineItem } from "@/components/ui/radial-orbital-timeline";
import { InteractiveTravelCard } from "@/components/ui/3d-card";

// Portfolio Skills Data adapted to the Orbital Timeline format
export const portfolioSkillsTimeline: TimelineItem[] = [
  {
    id: 1,
    title: "Frontend",
    date: "Core Stack",
    content: "Building responsive, modern, and high-performance user interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
    category: "Frontend",
    icon: Layout,
    relatedIds: [2, 4],
    status: "completed" as const,
    energy: 95,
  },
  {
    id: 2,
    title: "Backend",
    date: "APIs & Data",
    content: "Scalable server architectures, microservices, and databases with Node.js, FastAPI, SQL, and robust REST APIs.",
    category: "Backend",
    icon: Server,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 88,
  },
  {
    id: 3,
    title: "Tools & Platforms",
    date: "DevOps & Cloud",
    content: "Continuous delivery and infrastructure management with Git, Docker containers, AWS Cloud, and Vercel hosting.",
    category: "DevOps",
    icon: Wrench,
    relatedIds: [2],
    status: "completed" as const,
    energy: 82,
  },
  {
    id: 4,
    title: "Design",
    date: "UI/UX & AI",
    content: "Product design and generative AI workflows using Figma, scalable design systems, Canva, and Google AI Studio.",
    category: "Design",
    icon: Palette,
    relatedIds: [1],
    status: "completed" as const,
    energy: 90,
  },
];

export function RadialOrbitalTimelineDemo() {
  return (
    <div className="w-full bg-[#070B14] min-h-[600px] flex items-center justify-center">
      <RadialOrbitalTimeline timelineData={portfolioSkillsTimeline} />
    </div>
  );
}

export function InteractiveTravelCardDemo() {
  return (
    <div className="flex flex-wrap gap-6 min-h-[30rem] w-full items-center justify-center bg-[#070B14] p-8">
      <div style={{ perspective: "1000px" }}>
        <InteractiveTravelCard
          title="Project One"
          subtitle="A short, honest description of the problem this project solves and the part you played."
          imageUrl="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
          actionText="Live demo"
          href="#"
          tags={["React", "Node.js", "SQL"]}
          githubUrl="https://github.com/Aaryan08-web"
          onActionClick={() => {
            alert("Opening Project One Live Demo");
          }}
        />
      </div>

      <div style={{ perspective: "1000px" }}>
        <InteractiveTravelCard
          title="Project Two"
          subtitle="Modern web application with Next.js, server components, and Tailwind styling."
          imageUrl="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
          actionText="Live demo"
          href="#"
          tags={["Next.js", "TypeScript", "Tailwind"]}
          githubUrl="https://github.com/Aaryan08-web"
          onActionClick={() => {
            alert("Opening Project Two Live Demo");
          }}
        />
      </div>

      <div style={{ perspective: "1000px" }}>
        <InteractiveTravelCard
          title="Project Three"
          subtitle="High-performance backend API and containerized service architecture."
          imageUrl="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
          actionText="Live demo"
          href="#"
          tags={["Python", "FastAPI", "Docker"]}
          githubUrl="https://github.com/Aaryan08-web"
          onActionClick={() => {
            alert("Opening Project Three Live Demo");
          }}
        />
      </div>
    </div>
  );
}

export default {
  RadialOrbitalTimelineDemo,
  InteractiveTravelCardDemo,
};

