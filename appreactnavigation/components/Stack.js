import { StatusBar } from 'expo-status-bar';
import { createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from './Home';
import Contato from './Contato';
import Sobre from './Sobre';

const Stack = createNativeStackNavigator();

export default function StackF() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{ headerShown: false }}/>
      <Stack.Screen name="Contato" component={Contato} options={{ headerShown: false }}/>
      <Stack.Screen name="Sobre" component={Sobre} options={{ headerShown: false }}/>
    </Stack.Navigator>
  );
}