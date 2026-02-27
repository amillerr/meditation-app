import React from "react";
import { Text, View, FlatList } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import ScreenContainer from "../components/ScreenContainer";
import { MEDITATIONS, Meditation } from "../data/meditations";
import { useSubscription } from "../context/SubscriptionContext";

type Props = NativeStackScreenProps<RootStackParamList, "Meditations">;

function MeditationItem({ item }: { item: Meditation }) {
  return (
    <View className="mb-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <View className="flex-row items-center justify-between mb-1.5">
        <Text className="flex-1 text-base font-semibold text-white">
          {item.title}
        </Text>
        <Text className="text-xs text-white/60">
          {item.durationMinutes} мин
        </Text>
      </View>
      <Text className="text-[11px] uppercase tracking-[2px] text-white/40">
        {item.level === "beginner"
          ? "Для начинающих"
          : item.level === "intermediate"
          ? "Средний уровень"
          : "Продвинутый уровень"}
      </Text>
    </View>
  );
}

export default function MeditationsScreen({}: Props) {
  const { isSubscribed } = useSubscription();

  return (
    <ScreenContainer className="gap-6">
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

      <FlatList
        data={MEDITATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MeditationItem item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 24
        }}
      />
    </ScreenContainer>
  );
}

