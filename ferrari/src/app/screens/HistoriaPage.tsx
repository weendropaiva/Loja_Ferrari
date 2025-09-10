// screens/HistoriaPage.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

// 📌 Importando imagens
const imgF50 = require("../../../assets/historiaimagens/ferrari-f50.jpg");
const imgF1 = require("../../../assets/historiaimagens/f1.jpeg");
const imgLogo = require("../../../assets/categories/logo.png");
const imgLado = require("../../../assets/historiaimagens/ferrarilado.jpg");
const img250 = require("../../../assets/historiaimagens/ferrari-250.jpg");
const imgTestarossa = require("../../../assets/historiaimagens/Ferrari-Testarossa.jpg");
const imgF40 = require("../../../assets/historiaimagens/ferrari-f40.jpg");
const imgEnzo = require("../../../assets/historiaimagens/ferrari-enzo.jpg");
const imgLaFerrari = require("../../../assets/historiaimagens/FerrariLaFerrari.jpg");
const imgSergio = require("../../../assets/historiaimagens/ferrari-sergio.jpg");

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

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>História da Ferrari</Text>

        <Text style={styles.paragraph}>
          A Ferrari é uma das marcas mais icônicas da história do automobilismo
          e do luxo mundial. Fundada em 1929 por Enzo Ferrari como Scuderia
          Ferrari, inicialmente era apenas um time de corridas que preparava
          carros da Alfa Romeo. Porém, em 1946, a empresa lançou seu primeiro
          carro próprio, o Ferrari 125 S, equipado com um motor V12 que se
          tornaria marca registrada da fabricante.
        </Text>
        <Image source={imgF50} style={styles.image} />

        <Text style={styles.paragraph}>
          Desde o início, a Ferrari se destacou pela combinação de design
          arrojado, engenharia inovadora e paixão pelas pistas. O DNA da marca
          sempre esteve ligado à Fórmula 1, onde conquistou sua primeira vitória
          em 1951, apenas cinco anos após lançar seu primeiro carro de rua. Em
          1956, o lendário Juan Manuel Fangio conquistou um campeonato mundial
          com uma Ferrari, consolidando a marca como sinônimo de velocidade.
        </Text>
        <Image source={imgF1} style={styles.image} />

        <Text style={styles.section}>O Símbolo do Cavalo Rampante 🐎</Text>
        <Text style={styles.paragraph}>
          O famoso cavalo rampante tem origem na Primeira Guerra Mundial. Ele
          era o emblema pintado no avião de Francesco Baracca, um piloto
          italiano. Após sua morte, a mãe de Baracca pediu a Enzo Ferrari que
          utilizasse o cavalo em seus carros, acreditando que traria sorte. O
          emblema estreou em 1932 e permanece até hoje como um dos logotipos
          mais reconhecidos do planeta.
        </Text>
        <Image source={imgLogo} style={styles.logo} />

        <Text style={styles.section}>A Cor Vermelha 🔴</Text>
        <Text style={styles.paragraph}>
          O vermelho Ferrari, conhecido como "Rosso Corsa", não foi uma escolha
          inicial da marca, mas uma imposição da FIA nos primórdios das
          corridas: cada país deveria competir com uma cor diferente, e a Itália
          ficou com o vermelho. Com o tempo, a tonalidade se tornou inseparável
          da Ferrari, representando paixão, velocidade e exclusividade.
        </Text>
        <Image source={imgLado} style={styles.image} />

        <Text style={styles.section}>Modelos Icônicos</Text>

        <View style={styles.card}>
          <Image source={img250} style={styles.cardImage} />
          <Text style={styles.cardTitle}>Ferrari 250 GTO (1963)</Text>
          <Text style={styles.cardText}>
            Considerado por muitos o carro mais belo já produzido, o 250 GTO
            trazia motor V12 de 3.0 litros, 300 cv e desempenho impressionante
            para a época. É um dos carros mais valiosos em leilões, ultrapassando
            a marca de 70 milhões de dólares.
          </Text>
        </View>

        <View style={styles.card}>
          <Image source={imgTestarossa} style={styles.cardImage} />
          <Text style={styles.cardTitle}>Ferrari Testarossa (1984)</Text>
          <Text style={styles.cardText}>
            Símbolo dos anos 80, imortalizado em filmes e séries como Miami
            Vice. Com motor 4.9 V12 de 390 cv, ficou famoso pelas largas tomadas
            de ar laterais e linhas ousadas, típicas da década.
          </Text>
        </View>

        <View style={styles.card}>
          <Image source={imgF40} style={styles.cardImage} />
          <Text style={styles.cardTitle}>Ferrari F40 (1987)</Text>
          <Text style={styles.cardText}>
            Lançada para comemorar os 40 anos da Ferrari, a F40 foi o último
            carro supervisionado pessoalmente por Enzo Ferrari. Pesava apenas
            1100 kg e tinha motor V8 biturbo de 478 cv, tornando-se um dos
            supercarros mais lendários da história.
          </Text>
        </View>

        <View style={styles.card}>
          <Image source={imgEnzo} style={styles.cardImage} />
          <Text style={styles.cardTitle}>Ferrari Enzo (2002)</Text>
          <Text style={styles.cardText}>
            Criado em homenagem ao fundador, trazia tecnologias derivadas da
            Fórmula 1, como freios de cerâmica e câmbio de trocas rápidas. O
            motor V12 de 660 cv e a produção limitada a 400 unidades fizeram
            dele um clássico instantâneo.
          </Text>
        </View>

        <View style={styles.card}>
          <Image source={imgLaFerrari} style={styles.cardImage} />
          <Text style={styles.cardTitle}>LaFerrari (2013)</Text>
          <Text style={styles.cardText}>
            O primeiro híbrido da marca, combinando motor V12 de 800 cv com
            motor elétrico de 163 cv. Com mais de 960 cv no total, tornou-se
            referência em desempenho e sustentabilidade no mundo dos supercarros.
          </Text>
        </View>

        <View style={styles.card}>
          <Image source={imgSergio} style={styles.cardImage} />
          <Text style={styles.cardTitle}>Ferrari Sergio (2013)</Text>
          <Text style={styles.cardText}>
            Uma das edições mais exclusivas da marca, limitada a apenas 6
            unidades. Baseado na Ferrari 458, seu motor V8 de 605 cv acelerava
            de 0 a 100 km/h em apenas 3 segundos. Um tributo ao designer Sergio
            Pininfarina.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  scroll: { paddingBottom: 50 },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  backText: { marginLeft: 8, fontSize: 18, fontWeight: "bold" },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#B22222",
    textAlign: "center",
    marginBottom: 20,
  },
  section: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8,
    color: "#000",
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
    color: "#333",
    textAlign: "justify",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  logo: {
    width: 150,
    height: 200,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardImage: { width: "100%", height: 180, borderRadius: 12, marginBottom: 10 },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#B22222",
  },
  cardText: { fontSize: 14, color: "#333", lineHeight: 20, textAlign: "justify" },
});
