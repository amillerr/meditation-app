import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SubscriptionProvider } from "./src/context/SubscriptionContext";
import PaywallScreen from "./src/screens/PaywallScreen";
import MeditationsScreen from "./src/screens/MeditationsScreen";

export type RootStackParamList = {
  Paywall: undefined;
  Meditations: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "transparent"
  }
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SubscriptionProvider>
          <NavigationContainer theme={navigationTheme}>
            <Stack.Navigator
              initialRouteName="Paywall"
              screenOptions={{
                headerShown: false
              }}
            >
              <Stack.Screen name="Paywall" component={PaywallScreen} />
              <Stack.Screen name="Meditations" component={MeditationsScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SubscriptionProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

