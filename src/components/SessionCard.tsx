import React from "react";
import {
  ImageBackground,
  Pressable,
  PressableProps,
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
              <View className="rounded-full bg-black/60 px-2 py-1">
                <Text className="text-[11px] font-medium text-white">
                  {session.durationMinutes} мин
                </Text>
              </View>
              {session.isPremium && (
                <View className="flex-row items-center rounded-full bg-white/10 px-2 py-1">
                  {!isSubscribed && (
                    <Text className="mr-1 text-xs text-white">🔒</Text>
                  )}
                  <Text className="text-[11px] font-medium text-white/80">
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

