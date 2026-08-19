import { NavigationContainer } from '@react-navigation/native'; 
import { createStackNavigator } from '@react-navigation/stack';

import { List } from './pages/List';
import { Details } from './pages/Details';
import { colors } from './theme/colors';
import { icons } from './assets/icons';
import {
  HeaderTitleContainer,
  HeaderPokeballIcon,
  HeaderTitleText,
  HeaderLeftButton,
  HeaderLeftIcon
} from './App.styles';

// inicializa o navegador do tipo stack (pilha de telas)
const Stack = createStackNavigator();

// componente principal que gerencia o fluxo de navegação do aplicativo
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* configuração da tela de listagem de pokemons */}
        <Stack.Screen
          name="List"
          component={List}
          options={{ 
            headerTitle: () => (
              <HeaderTitleContainer>
                <HeaderPokeballIcon source={icons.pokeball} />
                <HeaderTitleText>POKÉDEX</HeaderTitleText>
              </HeaderTitleContainer>
            ),
            headerStyle: {
              backgroundColor: colors.primary, 
            },
            headerTintColor: '#ffffff', 
            headerShadowVisible: false,
            headerTitleAlign: 'center'
          }}
        />
        {/* configuração da tela de detalhes de cada pokemon */}
        <Stack.Screen
          name="Details"
          component={Details}
          options={({ navigation }) => ({ 
            headerTitle: () => (
              <HeaderTitleContainer>
                <HeaderPokeballIcon source={icons.pokeball} />
                <HeaderTitleText>POKÉDEX</HeaderTitleText>
              </HeaderTitleContainer>
            ),
            headerStyle: { backgroundColor: colors.primary },
            headerTintColor: '#ffffff',
            headerShadowVisible: false,
            headerTitleAlign: 'center',

            // adiciona botão personalizado no lado esquerdo para voltar à tela anterior
            headerLeft: () => (
              <HeaderLeftButton onPress={() => navigation.goBack()}>
                <HeaderLeftIcon source={icons.chevron} />
              </HeaderLeftButton>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}