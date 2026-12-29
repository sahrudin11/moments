export type Memory = {
  id: number;
  src: string;
  title: string;
  date: string; // YYYY-MM-DD
  location?: string;
  description?: string;
};

// Add your photos to public/memories and register them here.
// Example: src: "/memories/2025/beach-day.jpg"
export const memories: Memory[] = [
  // { id: 1, src: "/memories/2025/beach-day.jpg", title: "A day by the sea", date: "2025-08-17", location: "Bali" },
];
