import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <View style={{ marginTop: 20, marginLeft: 20 }}>
      style={estilos.tela}
      <Text style={{estilos.textoAzul}}>Universal React with Expo</Text>
      <Text style={{estilos.textoAzul }}>Universal React with Expo</Text>
      <Text style={{estilos.textoAzul }}>Universal React with Expo</Text>
    </View>    
  );
}

const estilos = StyleSheet.create({
  textoAzul: {
    color: 'blue',
  },
});
