import React, { useState } from "react";
import { StatusBar, TouchableOpacity, View, Text, Image, ScrollView } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Appbar, BottomNavigation, Drawer, MD3DarkTheme, Provider as PaperProvider } from "react-native-paper";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { NavigationContainer } from "@react-navigation/native";

import styles from "./styles";
import MainNavigator from "./navigation/MainNavigator";
import SettingsScreen from "./screens/SettingsScreen";
import LancamentoPage from "./screens/Lancamento.page";

export default function App() {
  const [index, setIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const routes = [
    { key: "home", title: "Home" },
    { key: "settings", title: "Configurações" },
  ];

  const renderScene = BottomNavigation.SceneMap({
    home: MainNavigator,
    settings: SettingsScreen,
  });

  const _handleSearch = () => console.log("Searching");

  return (
    <PaperProvider theme={MD3DarkTheme}>
      <SafeAreaProvider>
        <NavigationContainer>
          <SafeAreaView style={{ flex: 1 }}>
            <Appbar.Header style={{ backgroundColor: "#121212" }}>
              <TouchableOpacity onPress={() => setDrawerOpen(!drawerOpen)} style={styles.menuButton}>
                <MaterialCommunityIcons name="menu" size={28} color="#fff" />
              </TouchableOpacity>

              <View style={{ flex: 1, flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                <Image source={require("../../assets/categories/logo.png")} style={{ width: 32, height: 32, marginRight: 8 }} />
                <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>Ferrari</Text>
              </View>

              <Appbar.Action icon="magnify" onPress={_handleSearch} />
            </Appbar.Header>

            {drawerOpen && (
              <View style={[styles.drawer, { backgroundColor: '#1a1a1a', width: '70%', position: 'absolute', top: 0, bottom: 0, zIndex: 1000 }]}>
                <ScrollView>
                  <Drawer.Section title="Principal">
                    <Drawer.Item
                      label="Home"
                      icon="home"
                      active={index === 0}
                      onPress={() => { setIndex(0); setDrawerOpen(false); }}
                    />
                    <Drawer.Item
                      label="Lançamentos"
                      icon="car"
                      active={index === 1}
                      onPress={() => { setIndex(1); setDrawerOpen(false); }}
                    />
                  </Drawer.Section>

                  <Drawer.Section title="Configurações">
                    <Drawer.Item
                      label="Configurações"
                      icon="cog"
                      active={index === 2}
                      onPress={() => { setIndex(2); setDrawerOpen(false); }}
                    />
                  </Drawer.Section>

                  <Drawer.Section title="Informações">
                    <Drawer.Item
                      label="Sobre"
                      icon="information"
                      active={index === 3}
                      onPress={() => { setIndex(3); setDrawerOpen(false); }}
                    />
                  </Drawer.Section>
                </ScrollView>
              </View>
            )}

            <BottomNavigation
              navigationState={{ index, routes }}
              onIndexChange={setIndex}
              renderScene={renderScene}
              barStyle={{ backgroundColor: "#121212" }}
              activeColor="#ffffff"
              inactiveColor="#888888"
              renderIcon={({ route, color }) => {
                switch (route.key) {
                  case 'home':
                    return <MaterialCommunityIcons name="home" size={24} color={color} />;
                  case 'settings':
                    return <MaterialCommunityIcons name="cog" size={24} color={color} />;
                  default:
                    return null;
                }
              }}
            />

            <StatusBar style="auto" />
          </SafeAreaView>
        </NavigationContainer>
      </SafeAreaProvider>
    </PaperProvider>
  );
}
