import React from "react";
import { Pressable, Text, ActivityIndicator, PressableProps } from "react-native";
import { cn } from "../utils/cn";

type PrimaryButtonProps = PressableProps & {
  label: string;
  loading?: boolean;
  variant?: "primary" | "ghost";
};

export default function PrimaryButton({
  label,
  loading,
  variant = "primary",
  disabled,
  className,
  ...rest
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          opacity: pressed && !isDisabled ? 0.85 : 1,
          minHeight: 44
        },
        (rest as any).style
      ]}
      className={cn(
        "w-full items-center justify-center rounded-2xl py-3",
        variant === "primary" && "bg-primary",
        variant === "ghost" && "bg-transparent border border-white/10",
        isDisabled && "opacity-60",
        className as string
      )}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text
          className={cn(
            "text-base font-semibold",
            variant === "primary" ? "text-white" : "text-white"
          )}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

