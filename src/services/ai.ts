export type Mood = "happy" | "neutral" | "sad";

export async function generateAffirmation(mood: Mood): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  switch (mood) {
    case "happy":
      return "Сохрани это тёплое ощущение радости и позволь ему мягко подсветить каждое твое действие сегодня.";
    case "neutral":
      return "Даже в спокойные, обычные дни ты двигаешься вперёд. Дай себе немного мягкости и одобрения прямо сейчас.";
    case "sad":
      return "Твои чувства важны. Дыши глубже: с каждым выдохом отпускай хотя бы одну маленькую тревогу.";
    default:
      return "Сделай один мягкий вдох и напомни себе: ты уже делаешь достаточно.";
  }
}

