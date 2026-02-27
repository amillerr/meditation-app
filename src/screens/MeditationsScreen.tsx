import React from "react";
import { Text, View, FlatList, ImageBackground, Pressable } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import ScreenContainer from "../components/ScreenContainer";
import { SESSIONS, Session } from "../data/meditations";
import { useSubscription } from "../context/SubscriptionContext";

type Props = NativeStackScreenProps<RootStackParamList, "Meditations">;

type MeditationItemProps = {
  item: Session;
  isSubscribed: boolean;
  onPressLocked: () => void;
};

function MeditationItem({ item, isSubscribed, onPressLocked }: MeditationItemProps) {
  const locked = item.isPremium && !isSubscribed;

  const handlePress = () => {
    if (locked) {
      onPressLocked();
    } else {
      // здесь позже можно навигировать на экран сессии
    }
  };

  return (
    <Pressable onPress={handlePress} className="mb-4" accessibilityRole="button">
      <ImageBackground
        source={{ uri: item.image }}
        imageStyle={{ borderRadius: 24 }}
        style={{ borderRadius: 24 }}
      >
        <View
          className={`overflow-hidden rounded-3xl px-4 py-4 ${
            locked ? "bg-black/50" : "bg-black/35"
          }`}
        >
          <View className="mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="rounded-full bg-black/60 px-2 py-1">
                <Text className="text-[11px] font-medium text-white">
                  {item.durationMinutes} мин
                </Text>
              </View>
              {item.isPremium && (
                <View className="flex-row items-center rounded-full bg-white/10 px-2 py-1">
                  <Text className="mr-1 text-xs text-white">🔒</Text>
                  <Text className="text-[11px] font-medium text-white/80">
                    Premium
                  </Text>
                </View>
              )}
            </View>
          </View>

          <Text className="text-base font-semibold text-white">
            {item.title}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

export default function MeditationsScreen({ navigation }: Props) {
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

      <FlatList<Session>
        data={SESSIONS}
        keyExtractor={(item: Session) => item.id}
        renderItem={({ item }: { item: Session }) => (
          <MeditationItem
            item={item}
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

