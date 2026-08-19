import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do botão
export const ButtonStyle = styled.TouchableOpacity`
  background-color: ${colors.statusBar};
  padding-vertical: 14px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 25px;
  margin-bottom: 10px;
`;

// estilo do texto do botão
export const ButtonTextStyle = styled.Text`
  color: ${colors.shareButton};
  font-weight: bold;
  font-size: 16px;
`;