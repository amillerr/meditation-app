import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import { generateAffirmation } from "../services/aiService";

export type Mood = "happy" | "neutral" | "sad";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function AiMoodSection() {
  const [loadingMood, setLoadingMood] = useState<Mood | null>(null);
  const [affirmation, setAffirmation] = useState<string | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const handleMoodPress = async (mood: Mood) => {
    setLoadingMood(mood);
    setAffirmation(null);
    fadeAnim.setValue(0);

    const text = await generateAffirmation(mood);
    setAffirmation(text);
    setLoadingMood(null);

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 250,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true
    }).start();
  };

  return (
    <View className="items-center gap-3">
      <Text className="text-xs font-semibold uppercase tracking-[3px] text-white/70">
        Как ты себя чувствуешь?
      </Text>

      <View className="flex-row items-center justify-center gap-3">
        {(["happy", "neutral", "sad"] as Mood[]).map((mood) => (
          <View key={mood} className="flex-1 items-center">
            <AnimatedPressable
              onPress={() => handleMoodPress(mood)}
              style={({ pressed }) => [
                styles.emojiButton,
                pressed && styles.emojiPressed,
                loadingMood && loadingMood !== mood && styles.emojiDimmed
              ]}
              className="items-center justify-center rounded-2xl bg-white/5 px-4 py-3"
            >
              <Text style={styles.emoji}>
                {mood === "happy" ? "😊" : mood === "neutral" ? "😐" : "😔"}
              </Text>
            </AnimatedPressable>
          </View>
        ))}
      </View>

      {affirmation && (
        <Animated.View
          style={[
            styles.affirmationAnimated,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [6, 0]
                  })
                }
              ]
            }
          ]}
          className="mt-1 w-full rounded-2xl bg-white/5 px-4 py-3"
        >
          <Text className="mb-1.5 text-[11px] font-semibold uppercase tracking-[3px] text-white/70">
            Тихое напоминание
          </Text>
          <Text className="text-sm text-white/85">{affirmation}</Text>
        </Animated.View>
      )}

      {loadingMood && !affirmation && (
        <View className="mt-1 w-full rounded-2xl bg-white/5 px-4 py-3">
          <View className="flex-row items-center gap-2">
            <ActivityIndicator size="small" color="#e5e7eb" />
            <Text className="text-sm text-white/80">
              Подбираем фразу под твое настроение...
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  emojiButton: {
    minHeight: 44
  },
  emojiPressed: {
    opacity: 0.85
  },
  emojiDimmed: {
    opacity: 0.5
  },
  emoji: {
    fontSize: 28
  },
  affirmationAnimated: {
    // Animated-only styles live here; layout handled via className.
  }
});

