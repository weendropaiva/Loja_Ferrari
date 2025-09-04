import React, { useState } from "react";
import { StatusBar, ScrollView, ImageBackground, ImageRequireSource, TouchableOpacity, View, Text, Image } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Video } from "expo-av";
import { Appbar, BottomNavigation, Provider as PaperProvider, DarkTheme, Drawer } from "react-native-paper";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import styles from "./styles";

// Interface e dados dos carros
interface ICarCard {
  nome: string;
  img: ImageRequireSource;
  alt: string;
}

const carros: ICarCard[] = [
  { nome: "Historia", img: require("../../assets/categories/historia.jpg"), alt: "Foto de um Jetta GLI branco" },
  { nome: "Modelos", img: require("../../assets/categories/modelos.jpg"), alt: "Foto de um Polo vermelho" },
  { nome: "Loja", img: require("../../assets/categories/loja.jpg"), alt: "Foto de um T-Cross Extreme verde" },
  { nome: "Lançamentos", img: require("../../assets/categories/lançamento.avif"), alt: "Foto de lançamentos recentes" },
];

// Telas do BottomNavigation
function HomeScreen() {
  return (
    <ScrollView>
      {/* Vídeo */}
      <View style={styles.videoContainer}>
        <Video
          source={require("../../assets/video/ferrari.mp4")}
          style={styles.video}
          shouldPlay
          isLooping
          isMuted
          resizeMode="cover"
        />
      </View>

       

      {/* Cards */}
      {carros.map((carro: ICarCard, index: number) => (
        <View key={index} style={styles.card}>
          <ImageBackground
            source={carro.img}
            resizeMode="cover"
            style={styles.cardBackground}
          >
            <Text style={styles.nome}>{carro.nome}</Text>
          </ImageBackground>
        </View>
      ))}
    </ScrollView>
  );
}


function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Settings!</Text>
    </View>
  );
}

// App principal
export default function App() {
  const [index, setIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const routes = [
    { key: "home", title: "Home", icon: "home" },
    { key: "settings", title: "Settings", icon: "cog" },
  ];

  const renderScene = BottomNavigation.SceneMap({
    home: HomeScreen,
    settings: SettingsScreen,
  });

  const _handleSearch = () => console.log("Searching");

  return (
    <PaperProvider theme={DarkTheme}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>

          {/* Appbar escuro com logo e menu hambúrguer */}
          <Appbar.Header style={{ backgroundColor: "#121212" }}>
            {/* Botão hambúrguer */}
            <TouchableOpacity onPress={() => setDrawerOpen(!drawerOpen)} style={styles.menuButton}>
              <MaterialCommunityIcons name="menu" size={28} color="#fff" />
            </TouchableOpacity>

            {/* Logo e nome centralizados */}
            <View style={{ flex: 1, flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
              <Image source={require("../../assets/categories/logo.png")} style={{ width: 32, height: 32, marginRight: 8 }} />
              <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>Ferrari</Text>
            </View>

            {/* Ícone de busca */}
            <Appbar.Action icon="magnify" onPress={_handleSearch} />
          </Appbar.Header>

          {/* Drawer lateral simples */}
          {drawerOpen && (
            <View style={styles.drawer}>
              <Drawer.Section>
                <Drawer.Item label="Home" active={index === 0} onPress={() => { setIndex(0); setDrawerOpen(false); }} />
                <Drawer.Item label="Settings" active={index === 1} onPress={() => { setIndex(1); setDrawerOpen(false); }} />
              </Drawer.Section>
            </View>
          )}

          {/* Tela ativa */}
          {renderScene({ route: routes[index] })}

          {/* Bottom Navigation */}
          <BottomNavigation.Bar
            navigationState={{ index, routes }}
            onTabPress={({ route }) => {
              const newIndex = routes.findIndex((r) => r.key === route.key);
              if (newIndex !== -1) setIndex(newIndex);
            }}
            renderIcon={({ route, color }) => <MaterialCommunityIcons name={route.icon} size={24} color={color} />}
            getLabelText={({ route }) => route.title}
            barStyle={{ backgroundColor: "#121212" }}
            activeColor="#ffffff"
            inactiveColor="#888888"
          />

          <StatusBar style="auto" />
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
}
