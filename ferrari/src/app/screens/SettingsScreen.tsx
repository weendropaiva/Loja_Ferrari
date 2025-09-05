// screens/SettingsScreen.tsx
import React, { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { List } from "react-native-paper";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurações</Text>

      <List.Section>
        <List.Item
          title="Modo escuro"
          right={() => (
            <Switch
              value={darkMode}
              onValueChange={() => setDarkMode(!darkMode)}
            />
          )}
        />

        <List.Item
          title="Notificações"
          right={() => (
            <Switch
              value={notifications}
              onValueChange={() => setNotifications(!notifications)}
            />
          )}
        />
      </List.Section>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
