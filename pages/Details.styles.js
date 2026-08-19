import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do 'scroll'
export const DetailsScrollContainer = styled.ScrollView.attrs({
  contentContainerStyle: { flexGrow: 1 }
})`
  flex: 1;
  background-color: ${colors.backgroundDetails};
`;

// estilo do indicador de 'loading'
export const LoadingIndicator = styled.ActivityIndicator.attrs({
  size: 'large',
  color: '#0000ff'
})``;

// estilo do 'loading'
export const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

// estil do bloco que contém nome e tipo do pokemon
export const HeaderBlock = styled.View`
  padding: 20px;
  padding-top: 20px;
`;

// estilo do nome do pokemon
export const PokemonNameTitle = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: ${colors.branco};
  text-transform: capitalize;
`;

// estilo das badges
export const BadgeRow = styled.View`
  flex-direction: row;
  margin-top: 10px;
`;

// posicionamento da imagem
export const ImageCenterWrapper = styled.View`
  align-items: center;
  z-index: 10;
  margin-bottom: -50px;
`;

// estilo da imagem do pokemon
export const PokemonImage = styled.Image`
  width: 200px;
  height: 200px;
`;

// estilo do card com as informações do pokemon
export const WhiteCardContent = styled.View`
  background-color: #fff;
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
  border-bottom-left-radius: 30px;
  border-bottom-right-radius: 30px;
  padding-top: 70px;
  padding-horizontal: 24px;
  padding-bottom: 40px; 
  flex: 1; 
`;

// estilo da linha de métricas (peso e tamanho)
export const MetricsRow = styled.View`
  flex-direction: row;
  justify-content: space-around;
  margin-top: -20px;
  margin-bottom: 10px;
  background-color: ${colors.background};
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
  border-bottom-left-radius: 30px;
  border-bottom-right-radius: 30px;
  padding-top: 20px;
  padding-bottom: 20px;
`;

// estilo da coluna de métricas (peso e tamanho)
export const MetricColumn = styled.View`
  align-items: center;
  flex: 1;
`;

// estilo dos valores de métricas (peso e tamanho)
export const MetricValue = styled.Text`
  font-size: 22px;
  font-weight: bold;
  color: ${colors.text};
`;

// estilo das labels de métricas (peso e tamanho)
export const MetricLabel = styled.Text`
  font-size: 12px;
  color: ${colors.textLight};
`;

// estilo do divisor central (barra) das métricas
export const VerticalDivider = styled.View`
  width: 1px;
  background-color: ${colors.searchContainer};
  height: 100%;
`;

// estilo do texto de título dos 'stats'
export const BaseStatsTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  color: ${colors.text};
`;