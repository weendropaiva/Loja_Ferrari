// navigation/MainNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import HistoriaPage from "../screens/HistoriaPage";
import ModelosPage from "../screens/ModelosPage";
import LojaPage from "../screens/LojaPage";
import LancamentosPage from "../screens/LancamentoPage";

const Stack = createNativeStackNavigator();

export default function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // mantém seu appbar atual
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Historia" component={HistoriaPage} />
      <Stack.Screen name="Modelos" component={ModelosPage} />
      <Stack.Screen name="Loja" component={LojaPage} />
      <Stack.Screen name="Lancamentos" component={LancamentosPage} />
    </Stack.Navigator>
  );
}
