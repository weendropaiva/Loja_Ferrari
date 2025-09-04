// App.tsx
import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Appbar, Provider as PaperProvider } from 'react-native-paper';
import styles from './styles';

// Lista de alunos
const alunos: string[] = [
  "Sporting", "Confortline", "Family", 
];

// Imagem de fundo do card
const backCard = require('../../assets/backgrounds/card1.png');

export default function App() {
  // Funções do Appbar
  const _goBack = () => console.log('Voltar');
  const _handleCalendar = () => console.log('Calendário');
  const _handleSearch = () => console.log('Pesquisar');

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>

          {/* Barra superior */}
          <Appbar.Header>
            <Appbar.BackAction onPress={_goBack} />
            <Appbar.Content title="Ferrari" />
            <Appbar.Action icon="calendar" onPress={_handleCalendar} />
            <Appbar.Action icon="magnify" onPress={_handleSearch} />
          </Appbar.Header>

          {/* ScrollView com cards */}
          <ScrollView style={styles.scrollView}>
            {alunos.map((aluno, index) => (
              <View key={index} style={styles.card}>
                <ImageBackground
                  source={backCard}
                  resizeMode="cover"
                  style={styles.cardBackground}
                >
                  <Text style={styles.nome}>{aluno}</Text>
                </ImageBackground>
              </View>
            ))}
            <StatusBar style="auto" />
          </ScrollView>

        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
}
