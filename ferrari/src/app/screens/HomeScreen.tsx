// HomeScreen.tsx
import React from "react";
import { ScrollView, View, Text, ImageBackground, ImageRequireSource } from "react-native";
import { Video } from "expo-av";
import styles from "../styles";

// Interface e dados dos carros
interface ICarCard {
  nome: string;
  img: ImageRequireSource;
  alt: string;
}

const carros: ICarCard[] = [
  { nome: "Historia", img: require("../../../assets/categories/historia.jpg"), alt: "Foto de uma linha cronologica da F80 da Ferrari" },
  { nome: "Modelos", img: require("../../../assets/categories/modelos.jpg"), alt: "Foto de uma ferrari vermelha de frente" },
  { nome: "Loja", img: require("../../../assets/categories/loja.jpg"), alt: "Foto de um uma ferrari vermelha e uma ferrari de f1" },
  { nome: "Lançamentos", img: require("../../../assets/categories/lançamento.avif"), alt: "Foto de lançamentos recentes" },
];

export default function HomeScreen() {
  return (
    <ScrollView>
      {/* Vídeo */}
      <View style={styles.videoContainer}>
        <Video
          source={require("../../../assets/video/ferrari.mp4")}
          style={styles.video}
          shouldPlay
          isLooping
          isMuted
          resizeMode="cover"
        />
      </View>

      {/* Cards */}
      {carros.map((carro, index) => (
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
