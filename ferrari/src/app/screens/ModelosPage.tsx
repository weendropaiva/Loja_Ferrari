// screens/Modelos.page.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

export default function ModelosPage() {
  const navigation = useNavigation<any>();

  const modelos = [
    { nome: "Ferrari 488 GTB", potencia: "670 cv", categoria: "Superesportivo", publico: "Entusiastas de alta performance", imagem: require("../../../assets/modelos/488gtb.jpg") },
    { nome: "Ferrari LaFerrari", potencia: "963 cv", categoria: "Híbrido Hiperesportivo", publico: "Colecionadores e bilionários", imagem: require("../../../assets/modelos/ferrarilaferrari.jpg") },
    { nome: "Ferrari F40", potencia: "478 cv", categoria: "Clássico", publico: "Colecionadores", imagem: require("../../../assets/modelos/f40.jpg") },
    { nome: "Ferrari F50", potencia: "520 cv", categoria: "Clássico superesportivo", publico: "Apreciadores de raridades", imagem: require("../../../assets/modelos/f50.jpg") },
    { nome: "Ferrari Enzo", potencia: "660 cv", categoria: "Superesportivo", publico: "Apaixonados por inovação", imagem: require("../../../assets/modelos/enzo.jpg") },
    { nome: "Ferrari Testarossa", potencia: "390 cv", categoria: "Clássico icônico", publico: "Colecionadores nostálgicos", imagem: require("../../../assets/modelos/testarossa.jpg") },
    { nome: "Ferrari 812 Superfast", potencia: "800 cv", categoria: "Gran Turismo", publico: "Amantes de viagens luxuosas", imagem: require("../../../assets/modelos/812superfast.jpg") },
    { nome: "Ferrari SF90 Stradale", potencia: "1000 cv", categoria: "Híbrido superesportivo", publico: "Fãs de tecnologia", imagem: require("../../../assets/modelos/sf90.jpg") },
    { nome: "Ferrari Portofino", potencia: "600 cv", categoria: "Conversível GT", publico: "Quem busca estilo e conforto", imagem: require("../../../assets/modelos/portofino.webp") },
    { nome: "Ferrari Roma", potencia: "620 cv", categoria: "Coupé elegante", publico: "Quem deseja sofisticação moderna", imagem: require("../../../assets/modelos/roma.jpg") },
  ];

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="#000" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>

      <FlatList
        data={modelos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.imagem} style={styles.image} />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.info}>Potência: {item.potencia}</Text>
            <Text style={styles.info}>Categoria: {item.categoria}</Text>
            <Text style={styles.info}>Público: {item.publico}</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  backText: { marginLeft: 8, fontSize: 18, fontWeight: "bold" },
  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  image: { width: "100%", height: 180, borderRadius: 12, marginBottom: 10 },
  nome: { fontSize: 20, fontWeight: "bold", marginBottom: 6 },
  info: { fontSize: 16, textAlign: "center" },
});
