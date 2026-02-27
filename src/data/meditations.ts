export type Meditation = {
  id: string;
  title: string;
  durationMinutes: number;
  level: "beginner" | "intermediate" | "advanced";
};

export const MEDITATIONS: Meditation[] = [
  {
    id: "1",
    title: "Быстрая утренняя настройка",
    durationMinutes: 5,
    level: "beginner"
  },
  {
    id: "2",
    title: "Глубокое расслабление перед сном",
    durationMinutes: 15,
    level: "intermediate"
  },
  {
    id: "3",
    title: "Осознанность в течение дня",
    durationMinutes: 10,
    level: "beginner"
  },
  {
    id: "4",
    title: "Продвинутая практика дыхания",
    durationMinutes: 20,
    level: "advanced"
  }
];

