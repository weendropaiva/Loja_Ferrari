// screens/Historia.page.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

export default function HistoriaPage() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* Botão de voltar */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()} 
      >
        <MaterialCommunityIcons name="arrow-left" size={28} color="#000" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>

      
      <Text style={styles.text}>Ferrari a Marca que entrega elegancia e potencia</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "flex-start", alignItems: "center" },
  backButton: { 
    flexDirection: "row", 
    alignItems: "center", 
    alignSelf: "flex-start", 
    marginBottom: 20 
  },
  backText: { marginLeft: 8, fontSize: 18, fontWeight: "bold" },
  text: { fontSize: 24, fontWeight: "bold", textAlign: "center" },
});
