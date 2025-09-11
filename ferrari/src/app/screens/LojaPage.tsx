// screens/Loja.page.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, Dimensions, ScrollView } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

const lojas = [
  { id: "1", nome: "Maranello", cidade: "Itália", imagem: require("../../../assets/lojas/milao.avif") },
  { id: "2", nome: "Beverly Hills", cidade: "EUA", imagem: require("../../../assets/lojas/beverly-hills.jpg") },
  { id: "3", nome: "Dubai", cidade: "EAU", imagem: require("../../../assets/lojas/dubai.webp") },
  { id: "4", nome: "Londres", cidade: "Reino Unido", imagem: require("../../../assets/lojas/londres.jpg") },
  { id: "5", nome: "Tóquio", cidade: "Japão", imagem: require("../../../assets/lojas/tokyo.jpg") },
  { id: "6", nome: "Paris", cidade: "França", imagem: require("../../../assets/lojas/paris.jpg") },
  { id: "7", nome: "Xangai", cidade: "China", imagem: require("../../../assets/lojas/xangai.jpg") },
];

export default function LojaPage() {
  const navigation = useNavigation<any>();
  const { width } = Dimensions.get("window");

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <MaterialCommunityIcons name="arrow-left" size={28} color="#000" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Lojas Icônicas da Ferrari</Text>

      <Text style={styles.description}>
        Explore algumas das lojas mais icônicas da Ferrari pelo mundo. Cada loja proporciona uma experiência única, refletindo luxo, inovação e a paixão pelos carros mais desejados do planeta.
      </Text>

      <FlatList
        data={lojas}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        contentContainerStyle={{ paddingVertical: 20 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { width: width * 0.8 }]}>
            <Image source={item.imagem} style={styles.image} />
            <Text style={styles.lojaNome}>{item.nome}</Text>
            <Text style={styles.lojaCidade}>{item.cidade}</Text>
          </View>
        )}
      />

      <View style={styles.destaques}>
        <Text style={styles.subtitle}>Destaques</Text>
        <Text style={styles.text}>• Maranello: sede histórica da Ferrari.</Text>
        <Text style={styles.text}>• Beverly Hills: loja icônica no coração da Califórnia.</Text>
        <Text style={styles.text}>• Dubai: luxo e inovação em pleno Oriente Médio.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  backText: { marginLeft: 8, fontSize: 18, fontWeight: "bold" },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  description: { fontSize: 16, textAlign: "center", marginBottom: 20 },
  card: { backgroundColor: "#000", borderRadius: 15, marginHorizontal: 10, alignItems: "center", padding: 10 },
  image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 10 },
  lojaNome: { fontSize: 20, fontWeight: "bold", color: "#ff0000" },
  lojaCidade: { fontSize: 16, color: "#fff" },
  destaques: { marginTop: 20 },
  subtitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, marginBottom: 5 },
});
