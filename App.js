import { useFonts } from 'expo-font';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  const [fontsLoaded] = useFonts({
    jua: require('./assets/Fonts/Jua-Regular.ttf')
  });

  if (!fontsLoaded) {
    return null;
  }

  return <AppNavigator />;
}

