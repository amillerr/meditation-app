const MOOD_RESPONSES: Record<string, string> = {
  happy:
    "Сохрани это тёплое ощущение радости и позволь ему мягко подсветить каждый момент дня.",
  neutral:
    "Даже в спокойные дни ты двигаешься вперёд. Дай себе немного мягкости и одобрения прямо сейчас.",
  sad: "Твои чувства важны. Дыши глубже и позволь себе быть таким, какой ты есть, без осуждения."
};

export async function generateAffirmation(mood: string): Promise<string> {
  // Здесь в будущем можно заменить заглушку на реальный вызов LLM
  // (например, отправку mood и контекста в API OpenAI / Vertex / Bedrock).

  await new Promise((resolve) => setTimeout(resolve, 700));

  const key = mood.toLowerCase();

  if (MOOD_RESPONSES[key]) {
    return MOOD_RESPONSES[key];
  }

  return "Сделай мягкий вдох и напомни себе: ты уже делаешь достаточно для этого момента.";
}

