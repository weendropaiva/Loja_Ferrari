// App.tsx
import React, { useState } from "react";
import { StatusBar, TouchableOpacity, View, Text, Image } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import {
  Appbar,
  BottomNavigation,
  Drawer,
  MD3DarkTheme,
  Provider as PaperProvider,
} from "react-native-paper";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { NavigationContainer } from "@react-navigation/native";

import styles from "./styles";
import MainNavigator from "./navigation/MainNavigator";
import SettingsScreen from "./screens/SettingsScreen"; // sua tela de configurações

export default function App() {
  const [index, setIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const routes = [
    { key: "home", title: "Home", icon: "home" },
    { key: "settings", title: "Configurações", icon: "cog" },
  ];

  const renderScene = BottomNavigation.SceneMap({
    home: MainNavigator, // stack da HomeScreen e páginas dos cards
    settings: SettingsScreen,
  });

  const _handleSearch = () => console.log("Searching");

  return (
    <PaperProvider theme={MD3DarkTheme}>
      <SafeAreaProvider>
        <NavigationContainer>
          <SafeAreaView style={{ flex: 1 }}>
            {/* Appbar */}
            <Appbar.Header style={{ backgroundColor: "#121212" }}>
              <TouchableOpacity
                onPress={() => setDrawerOpen(!drawerOpen)}
                style={styles.menuButton}
              >
                <MaterialCommunityIcons name="menu" size={28} color="#fff" />
              </TouchableOpacity>

              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Image
                  source={require("../../assets/categories/logo.png")}
                  style={{ width: 32, height: 32, marginRight: 8 }}
                />
                <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>
                  Ferrari
                </Text>
              </View>

              <Appbar.Action icon="magnify" onPress={_handleSearch} />
            </Appbar.Header>

            {/* Drawer lateral */}
            {drawerOpen && (
              <View style={styles.drawer}>
                <Drawer.Section>
                  <Drawer.Item
                    label="Home"
                    active={index === 0}
                    onPress={() => {
                      setIndex(0);
                      setDrawerOpen(false);
                    }}
                  />
                  <Drawer.Item
                    label="Configurações"
                    active={index === 1}
                    onPress={() => {
                      setIndex(1);
                      setDrawerOpen(false);
                    }}
                  />
                </Drawer.Section>
              </View>
            )}

            {/* Bottom Navigation */}
            <BottomNavigation
              navigationState={{ index, routes }}
              onIndexChange={setIndex}
              renderScene={renderScene}
              barStyle={{ backgroundColor: "#121212" }}
              activeColor="#ffffff"
              inactiveColor="#888888"
            />

            <StatusBar style="auto" />
          </SafeAreaView>
        </NavigationContainer>
      </SafeAreaProvider>
    </PaperProvider>
  );
}
