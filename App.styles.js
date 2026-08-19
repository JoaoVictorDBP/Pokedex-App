import styled from 'styled-components/native';
import { fonts } from './assets/fonts/index';
import { colors } from './theme/colors';

// estilo do container que alinha o ícone e o título central do cabeçalho
export const HeaderTitleContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

// estilo da pokebola exibida no cabeçalho
export const HeaderPokeballIcon = styled.Image`
  width: 24px;
  height: 24px;
  margin-right: 8px;
`;

// estilo do texto do título do cabeçalho (POKÉDEX)
export const HeaderTitleText = styled.Text`
  font-family: ${fonts.bold};
  font-weight: bold;
  font-size: 20px;
  letter-spacing: 2px;
  color: ${colors.branco};
`;

// estilo da área clicável do botão de voltar
export const HeaderLeftButton = styled.TouchableOpacity`
  margin-left: 10px;
  padding: 5px;
`;

// estilo da seta de voltar (rotacionada para apontar para a esquerda)
export const HeaderLeftIcon = styled.Image`
  width: 25px;
  height: 25px;
  tint-color: ${colors.branco};
  transform: scaleX(-1);
`;