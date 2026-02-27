import React, { useState } from "react";
import { Text, View, ScrollView, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import PrimaryButton from "../components/PrimaryButton";
import { RootStackParamList } from "../../App";
import { useSubscription } from "../context/SubscriptionContext";
import { fakePurchase } from "../services/api";

type Props = NativeStackScreenProps<RootStackParamList, "Paywall">;

export default function PaywallScreen({ navigation }: Props) {
  const { subscribe } = useSubscription();
  const [loading, setLoading] = useState(false);

  const handleStartTrial = async () => {
    try {
      setLoading(true);
      await fakePurchase();
      // После успешной "покупки" помечаем пользователя как подписанного
      // в глобальном контексте, чтобы разблокировать контент по всему приложению.
      subscribe();
      navigation.replace("Meditations");
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigation.replace("Meditations");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#020617", "#111827", "#1f2937"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ flex: 1, justifyContent: "space-between" }}>
            <View className="gap-6">
              <View className="gap-2">
                <Text className="text-xs font-semibold uppercase tracking-[4px] text-white/60">
                  PREMIUM
                </Text>
                <Text className="text-4xl font-extrabold text-white leading-tight">
                  Unlock Your Calm
                </Text>
                <Text className="text-sm text-white/70">
                  Персональные практики, звуки для сна и дыхательные техники,
                  созданные, чтобы мягко замедлить темп дня.
                </Text>
              </View>

              <View className="gap-2">
                <Text className="text-sm font-semibold text-white">
                  Что включено:
                </Text>
                <View className="gap-1.5">
                  <Text className="text-xs text-white/70">
                    • Доступ ко всей библиотеке медитаций
                  </Text>
                  <Text className="text-xs text-white/70">
                    • Эксклюзивные треки для сна и фокуса
                  </Text>
                  <Text className="text-xs text-white/70">
                    • Персональные подборки под ваше настроение
                  </Text>
                  <Text className="text-xs text-white/70">
                    • Режим офлайн без рекламы
                  </Text>
                </View>
              </View>

              <View className="gap-3">
                <View className="rounded-3xl border border-white/15 bg-white/5 px-4 py-4">
                  <View className="flex-row items-center justify-between mb-2">
                    <View className="gap-0.5">
                      <Text className="text-sm font-semibold text-white">
                        Ежемесячно
                      </Text>
                      <Text className="text-[11px] text-white/60">
                        Гибкая подписка, отмена в любой момент
                      </Text>
                    </View>
                    <Text className="text-xl font-bold text-white">
                      $7.99
                    </Text>
                  </View>
                </View>

                <View className="rounded-3xl border border-primary/60 bg-primary/20 px-4 py-4">
                  <View className="flex-row items-center justify-between mb-2">
                    <View className="gap-0.5">
                      <View className="self-start rounded-full bg-primary px-2 py-0.5 mb-1">
                        <Text className="text-[10px] font-semibold text-white">
                          BEST VALUE
                        </Text>
                      </View>
                      <Text className="text-sm font-semibold text-white">
                        Ежегодно
                      </Text>
                      <Text className="text-[11px] text-white/70">
                        Экономия больше 40% в год
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-xl font-bold text-white">
                        $49.99
                      </Text>
                      <Text className="text-[11px] text-white/60">
                        $4.16 / мес
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            <View className="mt-8 gap-3">
              <PrimaryButton
                label="Start Free Trial"
                onPress={handleStartTrial}
                loading={loading}
              />
              <PrimaryButton
                label="Продолжить с ограниченным доступом"
                variant="ghost"
                onPress={handleSkip}
              />
              <Text className="text-[11px] text-center text-white/50">
                Пробный период продлится несколько дней. Вы сможете отменить
                подписку в любое время в настройках Apple ID или Google Play.
              </Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  gradient: {
    flex: 1
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 16
  }
});


