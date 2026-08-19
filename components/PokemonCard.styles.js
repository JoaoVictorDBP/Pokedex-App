import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do bloco branco do card
export const CardStyle = styled.TouchableOpacity`
  padding: 8px;
  flex-direction: row;
  align-items: center;
  background-color: ${colors.cardBackground};
  border-radius: 8px;
  margin-bottom: 8px;
  margin-horizontal: 12px;
`;

// estilo da imagem do pokemon
export const PokemonImageStyle = styled.Image`
  width: 50px;
  height: 50px;
  margin-right: 12px;
`;

// estilo do texto 
export const TextContainerStyle = styled.View`
  flex: 1;
  justify-content: center;
`;

// estilo do nome do pokemon
export const PokemonNameStyle = styled.Text`
  text-transform: capitalize;
  font-weight: 600;
  font-size: 16px;
  color: ${colors.text};
`;

// estilo do icone 'chevron'
export const ChevronIconStyle = styled.Image`
  width: 18px;
  height: 18px;
  tint-color: ${colors.iconChevron}; 
  margin-left: 8px;
`;

// estilo da linha de 'badges'
export const BadgeRowStyle = styled.View`
  flex-direction: row;
  margin-top: 4px;
`;