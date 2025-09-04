import React from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, ScrollView, ImageBackground, ImageRequireSource } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Video } from "expo-av";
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
    alt: "Foto de um Tiguan preto",
  },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.videoContainer}>
            <Video
              source={require("../../assets/video/ferrari.mp4")}
              style={styles.video}
              shouldPlay
              isLooping
              isMuted
              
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
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
