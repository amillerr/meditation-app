import React from "react";
import {
  ImageBackground,
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  View
} from "react-native";
import { Session } from "../data/meditations";

type SessionCardProps = PressableProps & {
  session: Session;
  isSubscribed: boolean;
  onPressLocked?: () => void;
};

export function SessionCard({
  session,
  isSubscribed,
  onPress,
  onPressLocked,
  style,
  ...rest
}: SessionCardProps) {
  const locked = session.isPremium && !isSubscribed;

  const handlePress = () => {
    if (locked && onPressLocked) {
      onPressLocked();
      return;
    }

    if (onPress) {
      onPress();
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={handlePress}
      // Premium сессии визуально блокируются и перенаправляют на Paywall,
      // пока пользователь не оформил подписку.
      style={({ pressed }) => [
        styles.pressable,
        pressed && styles.pressablePressed,
        style as any
      ]}
      className="mb-4"
      {...rest}
    >
      <ImageBackground
        source={{ uri: session.image }}
        imageStyle={{ borderRadius: 24 }}
        style={{ borderRadius: 24 }}
      >
        <View
          className={`rounded-3xl px-4 py-4 ${
            locked ? "bg-black/55" : "bg-black/35"
          }`}
        >
          <View className="mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="rounded-full bg-black/70 px-2 py-1">
                <Text className="text-[11px] font-medium text-white">
                  {session.durationMinutes} мин
                </Text>
              </View>
              {session.isPremium && (
                <View
                  className={`flex-row items-center rounded-full px-2 py-1 ${
                    locked ? "bg-primary/80" : "bg-white/15"
                  }`}
                >
                  {!isSubscribed && (
                    <View className="mr-1 h-4 w-4 items-center justify-center rounded-full bg-white/95">
                      <Text className="text-[10px] text-black">🔒</Text>
                    </View>
                  )}
                  <Text className="text-[11px] font-medium text-white">
                    Premium
                  </Text>
                </View>
              )}
            </View>
          </View>

          <Text className="text-base font-semibold text-white">
            {session.title}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    minHeight: 44
  },
  pressablePressed: {
    opacity: 0.9
  }
});


