import { Tabs } from "expo-router";
import { useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Image } from "react-native";

export default function TabLayout() {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const roleGetir = async () => {
      const savedRole = await AsyncStorage.getItem("role");

      console.log("TAB ROLE:", savedRole);

      setRole(savedRole);
    };

    roleGetir();
  }, []);

  if (role === null) {
    return null;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarButton: HapticTab,

        // AKTİF SEKME
        tabBarActiveTintColor: "#442f2a",

        // PASİF SEKME
        tabBarInactiveTintColor: "#9b8b84",

        // ALT MENÜ
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#e7ddd1",
          borderTopWidth: 1,
          height: 70,
          paddingTop: 8,
          paddingBottom: 8,
        },

        // YAZILAR
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >

      {/* ANA SAYFA */}

      <Tabs.Screen
        name="index"
        options={{
          title: "Ana Sayfa",

          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="house.fill"
              color={color}
            />
          ),
        }}
      />

      {/* SADECE ADMIN */}

      <Tabs.Screen
        name="kisiler"
        options={{
          title: "Yönetim",

          href:
            role === "ROLE_ADMIN"
              ? "/(tabs)/kisiler"
              : null,

       tabBarIcon: () => (
  <Image
    source={require("@/assets/images/kisi-removebg-preview.png")}
    style={{
      width: 40,
      height: 40,
      resizeMode: "contain",
    }}
  />
),
        }}
      />

      {/* SADECE USER */}

      <Tabs.Screen
        name="profil"
        options={{
          title: "Profil",

          href:
            role === "ROLE_USER"
              ? "/(tabs)/profil"
              : null,

          tabBarIcon: ({ color }) => (
            <Image
    source={require("@/assets/images/kisi-removebg-preview.png")}
    style={{
      width: 40,
      height: 40,
      resizeMode: "contain",
    }}
  />
          ),
        }}
      />

    </Tabs>
  );
}