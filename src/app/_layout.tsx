import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useContext } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import AuthProvider, { AuthContext } from "../context/AuthContext";
import FavoritesProvider from "../context/FavoritesContext";
import ListingsProvider from "../context/ListingsContext";
import { colors } from "../theme";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const RootNavigator = () => {
  const { session, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={session !== null}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="listings/[id]" options={{ title: "Zoekertje" }} />
        <Stack.Screen
          name="listings/new"
          options={{ title: "Zoekertje plaatsen" }}
        />
        <Stack.Screen
          name="appointment"
          options={{ title: "Afspraak plannen", presentation: "modal" }}
        />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <ListingsProvider>
        <FavoritesProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </FavoritesProvider>
      </ListingsProvider>
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: colors.background,
  },
});

export default RootLayout;
