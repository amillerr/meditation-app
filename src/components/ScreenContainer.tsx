import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, ScrollView, ViewProps } from "react-native";
import { cn } from "../utils/cn";

type ScreenContainerProps = ViewProps & {
  scrollable?: boolean;
  children: React.ReactNode;
};

export default function ScreenContainer({
  scrollable,
  children,
  style,
  ...rest
}: ScreenContainerProps) {
  if (scrollable) {
    return (
      <SafeAreaView style={{ flex: 1 }} className="bg-background">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            {...rest}
            style={style}
            className={cn("flex-1 px-4 py-6", (rest as any).className)}
          >
            {children}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-background">
      <View
        {...rest}
        style={style}
        className={cn("flex-1 px-4 py-6", (rest as any).className)}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

