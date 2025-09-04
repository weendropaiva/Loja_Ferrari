import React from "react";
import { StatusBar } from "expo-status-bar";
import { Text, View, ScrollView, ImageBackground, ImageRequireSource } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Video } from "expo-av";
import { Appbar } from "react-native-paper";
import styles from "./styles";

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

export default function App() {
  const _goBack = () => console.log("Went back");
  const _handleSearch = () => console.log("Searching");
  const _handleMore = () => console.log("Shown more");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <Appbar.Header>
          <Appbar.BackAction onPress={_goBack} />
          <Appbar.Content title="Ferrari App" />
          <Appbar.Action icon="magnify" onPress={_handleSearch} />
          <Appbar.Action icon="dots-vertical" onPress={_handleMore} />
        </Appbar.Header>

        {/* Conteúdo Scrollável */}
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

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
