import React, { useState } from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import ScreenContainer from "../components/ScreenContainer";
import PrimaryButton from "../components/PrimaryButton";
import { RootStackParamList } from "../../App";
import { useSubscription } from "../context/SubscriptionContext";
import { fakePurchase } from "../services/api";

type Props = NativeStackScreenProps<RootStackParamList, "Paywall">;

export default function PaywallScreen({ navigation }: Props) {
  const { subscribe } = useSubscription();
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    try {
      setLoading(true);
      await fakePurchase();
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
    <ScreenContainer scrollable className="justify-between gap-8">
      <View className="flex-1 justify-center gap-6">
        <View className="gap-3">
          <Text className="text-xs font-semibold uppercase tracking-[3px] text-primary">
            Медитации без стресса
          </Text>
          <Text className="text-3xl font-extrabold text-white leading-tight">
            Откройте доступ ко всем практикам
          </Text>
          <Text className="text-sm text-white/70">
            Короткие направленные медитации, дыхательные упражнения и треки для
            сна — всё в одном минималистичном приложении.
          </Text>
        </View>

        <View className="rounded-3xl border border-white/10 bg-white/5 p-4 gap-3">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-semibold text-white">
              Полный доступ
            </Text>
            <Text className="text-base font-semibold text-primary">
              $29.99 / год
            </Text>
          </View>
          <View className="gap-1">
            <Text className="text-xs text-white/70">
              • Неограниченный доступ ко всем медитациям
            </Text>
            <Text className="text-xs text-white/70">
              • Новые практики каждую неделю
            </Text>
            <Text className="text-xs text-white/70">
              • Доступ офлайн и без рекламы
            </Text>
          </View>
        </View>
      </View>

      <View className="w-full gap-3">
        <PrimaryButton
          label="Продолжить"
          onPress={handleContinue}
          loading={loading}
        />
        <PrimaryButton
          label="Продолжить с ограниченным доступом"
          variant="ghost"
          onPress={handleSkip}
        />
        <Text className="text-[11px] text-center text-white/50">
          Оплата будет списана после окончания пробного периода. Отменить
          подписку можно в любое время.
        </Text>
      </View>
    </ScreenContainer>
  );
}

