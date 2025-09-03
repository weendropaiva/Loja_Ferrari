// App.tsx
import * as React from 'react';
import { Text, View, ScrollView, ImageBackground } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Appbar } from 'react-native-paper';
import styles from './styles';

// Lista de alunos
const alunos: string[] = [
  "Kallebe","Kauan","Luiz","Maria","Matheus A","Matheus M","Nickolas",
  "Nicoly","Otávio","Paulo","Pedro","Pietro","Ramon","Raul","Ricardo",
  "Robson","Silas","Vinícius","Vitor","Weendro"
];

// Card de fundo
const backCard = require('../../assets/backgrounds/card1.png'); // caminho fixo

export default function App() {

  const _goBack = () => console.log('Went back');
  const _handleSearch = () => console.log('Searching');
  const _handleMore = () => console.log('Shown more');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Barra superior */}
        <Appbar.Header style={{ backgroundColor: "transparent" }}>
          <Appbar.BackAction onPress={_goBack} />
          <Appbar.Content title="Ferrari" titleStyle={{ color: "white" }} />
          <Appbar.Action icon="magnify" onPress={_handleSearch} />
          <Appbar.Action icon="dots-vertical" onPress={_handleMore} />
        </Appbar.Header>

        {/* Lista de cards */}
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
        </ScrollView>

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
