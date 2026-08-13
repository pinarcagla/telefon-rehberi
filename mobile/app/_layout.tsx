import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import "react-native-reanimated";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureApi } from "../../shared/api/axios";


configureApi(
    process.env.EXPO_PUBLIC_API_URL,
    () => AsyncStorage.getItem("token")
);

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="login"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
      </Stack>

      <StatusBar style="auto" />
    </>
  );
}