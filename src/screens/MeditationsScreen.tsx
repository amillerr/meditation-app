import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Pressable,
  Text,
  View,
  FlatList
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import ScreenContainer from "../components/ScreenContainer";
import { SESSIONS, Session } from "../data/meditations";
import { useSubscription } from "../context/SubscriptionContext";
import { SessionCard } from "../components/SessionCard";
import { generateAffirmation } from "../services/aiService";

type Mood = "happy" | "neutral" | "sad";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = NativeStackScreenProps<RootStackParamList, "Meditations">;

export default function MeditationsScreen({ navigation }: Props) {
  const { isSubscribed } = useSubscription();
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
    <ScreenContainer className="gap-6">
      <View className="gap-4">
        <View className="gap-1">
        <Text className="text-xs font-semibold uppercase tracking-[3px] text-primary">
          Ваши практики
        </Text>
        <Text className="text-2xl font-bold text-white">
          Медитации для каждого дня
        </Text>
        <Text className="text-xs text-white/60">
          Короткие и удобные сессии, которые легко вписать в расписание.
        </Text>
        {!isSubscribed && (
          <Text className="text-[11px] text-primary mt-1">
            У вас ограниченный доступ. Оформите подписку, чтобы открыть все
            медитации.
          </Text>
        )}
        </View>

        <View className="items-center gap-3">
          <Text className="text-xs font-semibold uppercase tracking-[3px] text-white/70">
            Как ты себя чувствуешь?
          </Text>
          <View className="flex-row items-center justify-center gap-3">
            <View className="flex-1 items-center">
              <AnimatedPressable
                onPress={() => handleMoodPress("happy")}
                style={{ opacity: loadingMood && loadingMood !== "happy" ? 0.5 : 1 }}
                className="items-center justify-center rounded-2xl bg-white/5 px-4 py-3"
              >
                <Text style={{ fontSize: 28 }}>😊</Text>
              </AnimatedPressable>
            </View>
            <View className="flex-1 items-center">
              <AnimatedPressable
                onPress={() => handleMoodPress("neutral")}
                style={{ opacity: loadingMood && loadingMood !== "neutral" ? 0.5 : 1 }}
                className="items-center justify-center rounded-2xl bg-white/5 px-4 py-3"
              >
                <Text style={{ fontSize: 28 }}>😐</Text>
              </AnimatedPressable>
            </View>
            <View className="flex-1 items-center">
              <AnimatedPressable
                onPress={() => handleMoodPress("sad")}
                style={{ opacity: loadingMood && loadingMood !== "sad" ? 0.5 : 1 }}
                className="items-center justify-center rounded-2xl bg-white/5 px-4 py-3"
              >
                <Text style={{ fontSize: 28 }}>😔</Text>
              </AnimatedPressable>
            </View>
          </View>

          {affirmation && (
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [6, 0]
                    })
                  }
                ]
              }}
              className="mt-1 w-full rounded-2xl bg-white/5 px-4 py-3"
            >
              <Text className="text-[11px] font-semibold uppercase tracking-[3px] text-white/70 mb-1.5">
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
      </View>

      <FlatList<Session>
        data={SESSIONS}
        keyExtractor={(item: Session) => item.id}
        renderItem={({ item }: { item: Session }) => (
          <SessionCard
            session={item}
            isSubscribed={isSubscribed}
            onPressLocked={() => {
              navigation.navigate("Paywall");
            }}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 24
        }}
      />
    </ScreenContainer>
  );
}

