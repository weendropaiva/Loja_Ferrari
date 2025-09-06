// screens/HomeScreen.tsx
import React from "react";
import { ScrollView, View, Text, ImageBackground, TouchableOpacity, ImageRequireSource } from "react-native";
import { Video } from "expo-av";
import { useNavigation } from "@react-navigation/native";
import styles from "../styles";

// Interface e dados dos carros
interface ICarCard {
  nome: string;
  img: ImageRequireSource;
  alt: string;
  page?: string; // página de destino
}

const carros: ICarCard[] = [
  { nome: "Historia", img: require("../../../assets/categories/historia.jpg"), alt: "Foto de uma linha cronologica da F80 da Ferrari", page: "Historia" },
  { nome: "Modelos", img: require("../../../assets/categories/modelos.jpg"), alt: "Foto de uma ferrari vermelha de frente", page: "Modelos" },
  { nome: "Loja", img: require("../../../assets/categories/loja.jpg"), alt: "Foto de um uma ferrari vermelha e uma ferrari de f1", page: "Loja" },
  { nome: "Lançamentos", img: require("../../../assets/categories/lançamentos.avif"), alt: "Foto de lançamentos recentes", page: "Lancamentos" },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();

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
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => {
            if (carro.page) navigation.navigate(carro.page);
          }}
        >
          <ImageBackground
            source={carro.img}
            resizeMode="cover"
            style={styles.cardBackground}
          >
            <Text style={styles.nome}>{carro.nome}</Text>
          </ImageBackground>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
