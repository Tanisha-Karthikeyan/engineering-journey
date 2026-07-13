import type { Journey } from "@/lib/types";

export const MOCK_JOURNEYS: Journey[] = [
  {
    id: "1",
    title: "Web Foundation",
    description: "Learn the fundamentals of modern web development.",
    order: 1,
    completed: true,
  },
  {
    id: "2",
    title: "Core Data Layer",
    description: "Build a scalable frontend data architecture.",
    order: 2,
    completed: false,
  },
  {
    id: "3",
    title: "Authentication",
    description: "Add user authentication and authorization.",
    order: 3,
    completed: false,
  },
];
