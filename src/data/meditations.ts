export type Session = {
  id: string;
  title: string;
  durationMinutes: number;
  image: string;
  isPremium: boolean;
};

export const SESSIONS: Session[] = [
  {
    id: "1",
    title: "Быстрая утренняя настройка",
    durationMinutes: 5,
    image:
      "https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800",
    isPremium: false
  },
  {
    id: "2",
    title: "Глубокое расслабление перед сном",
    durationMinutes: 15,
    image:
      "https://images.pexels.com/photos/2908175/pexels-photo-2908175.jpeg?auto=compress&cs=tinysrgb&w=800",
    isPremium: true
  },
  {
    id: "3",
    title: "Осознанность в течение дня",
    durationMinutes: 10,
    image:
      "https://images.pexels.com/photos/3822922/pexels-photo-3822922.jpeg?auto=compress&cs=tinysrgb&w=800",
    isPremium: false
  },
  {
    id: "4",
    title: "Продвинутая практика дыхания",
    durationMinutes: 20,
    image:
      "https://images.pexels.com/photos/3822611/pexels-photo-3822611.jpeg?auto=compress&cs=tinysrgb&w=800",
    isPremium: true
  }
];

