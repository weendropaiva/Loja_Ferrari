import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { Text, View, ScrollView, ImageBackground, ImageRequireSource } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Video } from "expo-av";
import { Appbar, BottomNavigation, Provider as PaperProvider, DarkTheme } from "react-native-paper";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import styles from "./styles";

// Interface e dados dos carros
interface ICarCard {
  nome: string;
  img: ImageRequireSource;
  alt: string;
}

const carros: ICarCard[] = [
  {
    nome: "Historia",
    img: require("../../assets/categories/historia.jpg"),
    alt: "Foto de um Jetta GLI branco",
  },
  {
    nome: "Modelos",
    img: require("../../assets/categories/modelos.jpg"),
    alt: "Foto de um Polo vermelho",
  },
  {
    nome: "Loja",
    img: require("../../assets/categories/loja.jpg"),
    alt: "Foto de um T-Cross Extreme verde",
  },
  {
    nome: "Lançamentos",
    img: require("../../assets/categories/lançamento.avif"),
    alt: "Foto de lançamentos recentes",
  },
];

// Telas do BottomNavigation
function HomeScreen() {
  return (
    <ScrollView>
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

  const routes = [
    { key: "home", title: "Home", icon: "home" },
    { key: "settings", title: "Settings", icon: "cog" },
  ];

  const renderScene = BottomNavigation.SceneMap({
    home: HomeScreen,
    settings: SettingsScreen,
  });

  const getTitle = () => {
    switch (routes[index].key) {
      case "home":
        return "Ferrari App";
      case "settings":
        return "Configurações";
      default:
        return "";
    }
  };

  const _goBack = () => console.log("Went back");
  const _handleSearch = () => console.log("Searching");
  const _handleMore = () => console.log("Shown more");

  return (
    <PaperProvider theme={DarkTheme}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          {/* Appbar escuro */}
          <Appbar.Header style={{ backgroundColor: "#121212" }}>
            <Appbar.BackAction onPress={_goBack} />
            <Appbar.Content title={getTitle()} />
            <Appbar.Action icon="magnify" onPress={_handleSearch} />
            <Appbar.Action icon="dots-vertical" onPress={_handleMore} />
          </Appbar.Header>

          {/* Tela ativa */}
          {renderScene({ route: routes[index] })}

          {/* Bottom Navigation */}
          <BottomNavigation.Bar
            navigationState={{ index, routes }}
            onTabPress={({ route }) => {
              const newIndex = routes.findIndex((r) => r.key === route.key);
              if (newIndex !== -1) setIndex(newIndex);
            }}
            renderIcon={({ route, color }) => (
              <MaterialCommunityIcons name={route.icon} size={24} color={color} />
            )}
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
