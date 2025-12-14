import { useEffect, useState } from "react";
import { theme } from "@/constants/theme";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View, Text } from "react-native";
import { size } from "@/constants/sizes";
import * as SplashScreen from "expo-splash-screen";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { DatabaseProvider } from "@/context/database";
import { initializeDB } from "@/lib/db/db";
import migrations from "@/drizzle/migrations";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";

SplashScreen.preventAutoHideAsync();
const { expo, db } = initializeDB();

export default function Layout() {
  const [isReady, setIsReady] = useState(false);
  const { success, error } = useMigrations(db, migrations);
  useDrizzleStudio(expo);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hide();
    }
  }, [isReady]);

  if (error) {
    return (
      <View style={[styles.altContainer]}>
        <Text style={[styles.altText, { color: theme.danger }]}>
          Migration error: {error.message}
        </Text>
      </View>
    );
  }
  if (!success) {
    return (
      <View style={[styles.altContainer]}>
        <Text style={[styles.altText]}>Migration is in progress...</Text>
      </View>
    );
  }

  if (!isReady) {
    return null;
  }

  return (
    <DatabaseProvider>
      <Tabs
        initialRouteName="index"
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBarStyle,
          tabBarActiveTintColor: theme.accent,
          tabBarInactiveTintColor: theme.textMuted,
          tabBarShowLabel: false,
        }}
      >
        <Tabs.Screen
          name="stats"
          options={{
            title: "Stats",
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? "stats-chart" : "stats-chart-outline"}
                color={color}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                color={color}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? "settings" : "settings-outline"}
                color={color}
                size={size}
              />
            ),
          }}
        />
      </Tabs>
    </DatabaseProvider>
  );
}

const styles = StyleSheet.create({
  tabBarStyle: {
    borderTopWidth: 0,
    backgroundColor: theme.background,
  },
  tabBarIcon: {
    fontSize: size.icon.lg,
  },
  altContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.background,
    padding: 20,
  },
  altText: {
    color: theme.textPrimary,
    fontSize: size.text.lg,
    textAlign: "center",
  },
});
