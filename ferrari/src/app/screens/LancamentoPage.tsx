import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Animated } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

const carros = [
  { id: '1', nome: 'Ferrari SF90 Stradale', ano: 2023, imagem: require('../../../assets/lancamentos/sf90.jpg'), potencia: '1000 HP', velocidade: '340 km/h' },
  { id: '2', nome: 'Ferrari Roma', ano: 2024, imagem: require('../../../assets/lancamentos/roma.webp'), potencia: '620 HP', velocidade: '320 km/h' },
  { id: '3', nome: 'Ferrari Daytona SP3', ano: 2025, imagem: require('../../../assets/lancamentos/daytona.avif'), potencia: '840 HP', velocidade: '340 km/h' },
  { id: '4', nome: 'Ferrari Purosangue', ano: 2024, imagem: require('../../../assets/lancamentos/purosangue.jpg'), potencia: '715 HP', velocidade: '310 km/h' },
  { id: '5', nome: 'Ferrari 296 GTB', ano: 2023, imagem: require('../../../assets/lancamentos/296GTB.webp'), potencia: '830 HP', velocidade: '330 km/h' },
];

const { width } = Dimensions.get('window');
const cardWidth = width * 0.7;

export default function LancamentoPage() {
  const navigation = useNavigation<any>();
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="#fff" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Lançamentos Ferrari</Text>
      <Text style={styles.subtitle}>Conheça os modelos mais recentes e exclusivos</Text>

      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        snapToInterval={cardWidth + 20}
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
      >
        {carros.map((item, index) => {
          const inputRange = [
            (index - 1) * (cardWidth + 20),
            index * (cardWidth + 20),
            (index + 1) * (cardWidth + 20)
          ];
          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1, 0.9],
            extrapolate: 'clamp'
          });
          return (
            <Animated.View key={item.id} style={[styles.card, { transform: [{ scale }] }]}>
              <Image source={item.imagem} style={styles.carImage} />
              <Text style={styles.carName}>{item.nome}</Text>
              <Text style={styles.carAno}>Ano: {item.ano}</Text>
              <View style={styles.details}>
                <Text style={styles.detailText}>Potência: {item.potencia}</Text>
                <Text style={styles.detailText}>Velocidade: {item.velocidade}</Text>
              </View>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Saiba Mais</Text>
              </TouchableOpacity>
            </Animated.View>
          )
        })}
      </Animated.ScrollView>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Experiência Ferrari</Text>
        <Text style={styles.infoText}>
          Explore a potência, design e inovação de cada modelo. Sinta a emoção de dirigir um verdadeiro supercarro.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d', paddingTop: 40 },
  backButton: { flexDirection: "row", alignItems: "center", marginLeft: 20, marginBottom: 20 },
  backText: { marginLeft: 8, fontSize: 18, fontWeight: "bold", color: '#fff' },
  title: { fontSize: 30, fontWeight: "bold", textAlign: "center", color: '#FF2800', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#ccc', textAlign: 'center', marginBottom: 20 },
  card: { 
    width: cardWidth, 
    backgroundColor: '#1a1a1a', 
    borderRadius: 20, 
    marginRight: 20, 
    padding: 15, 
    alignItems: "center", 
    shadowColor: "#FF2800",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 10
  },
  carImage: { width: '100%', height: 180, borderRadius: 15, marginBottom: 15 },
  carName: { fontSize: 22, fontWeight: "bold", color: '#fff', marginBottom: 5, textAlign: 'center' },
  carAno: { fontSize: 16, color: '#ccc', marginBottom: 10 },
  details: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 10 },
  detailText: { fontSize: 14, color: '#ccc', fontWeight: 'bold' },
  button: { backgroundColor: '#FF2800', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  infoSection: { marginTop: 30, paddingHorizontal: 20 },
  infoTitle: { fontSize: 22, fontWeight: 'bold', color: '#FF2800', marginBottom: 10, textAlign: 'center' },
  infoText: { fontSize: 16, color: '#ccc', textAlign: 'center', lineHeight: 22 },
});
