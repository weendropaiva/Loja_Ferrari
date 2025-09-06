import React, { useState } from "react";
import { View, Text, Switch, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { List, RadioButton } from "react-native-paper";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(false);
  const [locationAccess, setLocationAccess] = useState(true);
  const [autoUpdates, setAutoUpdates] = useState(false);
  const [useBiometrics, setUseBiometrics] = useState(false);
  const [languageExpanded, setLanguageExpanded] = useState(false);
  const [language, setLanguage] = useState("pt");

  const handleCreateAccount = () => {
    console.log("Criar conta acionado");
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>Configurações</Text>

        <List.Section>
          <List.Item title="Modo escuro" right={() => (
            <Switch value={darkMode} onValueChange={() => setDarkMode(!darkMode)} />
          )} />

          <List.Item title="Notificações" right={() => (
            <Switch value={notifications} onValueChange={() => setNotifications(!notifications)} />
          )} />

          <List.Item title="Som do aplicativo" right={() => (
            <Switch value={sound} onValueChange={() => setSound(!sound)} />
          )} />

          <List.Item title="Vibração" right={() => (
            <Switch value={vibration} onValueChange={() => setVibration(!vibration)} />
          )} />

          <List.Item title="Acesso à localização" right={() => (
            <Switch value={locationAccess} onValueChange={() => setLocationAccess(!locationAccess)} />
          )} />

          <List.Item title="Atualizações automáticas" right={() => (
            <Switch value={autoUpdates} onValueChange={() => setAutoUpdates(!autoUpdates)} />
          )} />

          <List.Item title="Usar biometria" right={() => (
            <Switch value={useBiometrics} onValueChange={() => setUseBiometrics(!useBiometrics)} />
          )} />

          <List.Accordion
            title="Idioma"
            expanded={languageExpanded}
            onPress={() => setLanguageExpanded(!languageExpanded)}
          >
            <RadioButton.Group onValueChange={(value) => setLanguage(value)} value={language}>
              <RadioButton.Item label="Português" value="pt" />
              <RadioButton.Item label="Inglês" value="en" />
              <RadioButton.Item label="Espanhol" value="es" />
            </RadioButton.Group>
          </List.Accordion>

          <List.Item title="Criar conta" right={() => (
            <TouchableOpacity onPress={handleCreateAccount}>
              <Text style={styles.createAccountButton}>Iniciar</Text>
            </TouchableOpacity>
          )} />
        </List.Section>
      </ScrollView>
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
  createAccountButton: {
    color: "#0f0",
    fontWeight: "bold",
    padding: 6,
  },
});
