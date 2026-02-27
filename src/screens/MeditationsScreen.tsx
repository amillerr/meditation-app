import React from "react";
import { Text, View, FlatList } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import ScreenContainer from "../components/ScreenContainer";
import { SESSIONS, Session } from "../data/meditations";
import { useSubscription } from "../context/SubscriptionContext";
import { SessionCard } from "../components/SessionCard";
import { AiMoodSection } from "../components/AiMoodSection";

type Props = NativeStackScreenProps<RootStackParamList, "Meditations">;

export default function MeditationsScreen({ navigation }: Props) {
  const { isSubscribed } = useSubscription();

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
            // Если пользователь без подписки, подчёркиваем, что часть сессий будет заблокирована
            // и при нажатии на них мы отправим его на экран Paywall.
            <Text className="mt-1 text-[11px] text-primary">
              У вас ограниченный доступ. Оформите подписку, чтобы открыть все
              медитации.
            </Text>
          )}
        </View>

        <AiMoodSection />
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

