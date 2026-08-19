import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do badge
export const BadgeContainerStyle = styled.View`
  background-color: ${props => props.$typeColor};
  border-radius: ${props => props.$isLarge ? '20px' : '4px'};
  padding-horizontal: ${props => props.$isLarge ? '12px' : '6px'};
  padding-vertical: ${props => props.$isLarge ? '6px' : '2px'};
  margin-right: ${props => props.$isLarge ? '8px' : '6px'};
  border-width: ${props => props.$isLarge ? '1px' : '0px'};
  border-color: rgba(255, 255, 255, 0.3);
`;
 
// estilo do texto de tipo do pokemon
export const BadgeTextStyle = styled.Text`
  color: ${colors.branco};
  font-weight: bold;
  font-size: ${props => props.$isLarge ? '12px' : '9px'};
  text-transform: uppercase;
`;