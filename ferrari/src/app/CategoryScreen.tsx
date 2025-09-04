import * as React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CategoryScreen({ route }) {
  const { category } = route.params;
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{`Categoria: ${category}`}</Text>
    </SafeAreaView>
  );
}
