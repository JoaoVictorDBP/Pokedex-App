import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do container principal da página
export const MainContainer = styled.View`
  flex: 1;
  background-color: ${colors.background};
`;

// estilo da linha que alinha o campo de busca e o botão de filtro
export const SearchRow = styled.View`
  flex-direction: row;
  align-items: center;
  padding-right: 10px;
`;

// estilo do container que faz o campo de busca ocupar o espaço restante
export const SearchWrapper = styled.View`
  flex: 1;
`;

// estilo do botão que abre/fecha o menu de filtros
export const FilterIconButton = styled.TouchableOpacity`
  padding: 10px;
  background-color: ${colors.filter};
  border-radius: 8px;
`;

// estilo do ícone de engrenagem/filtro
export const FilterIcon = styled.Image`
  width: 25px;
  height: 25px;
`;

// estilo do container do menu de tipos (com quebra de linha automática)
export const FilterMenuContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  padding: 10px;
  background-color: ${colors.filterCont};
`;

// estilo do botão de cada tipo (muda de cor dinamicamente se estiver selecionado)
export const FilterButton = styled.TouchableOpacity`
  padding: 8px;
  margin: 4px;
  border-radius: 16px;
  background-color: ${props => props.$isSelected ? '#488270' : '#fff'};
`;

// estilo do texto do tipo (muda de cor dinamicamente se estiver selecionado)
export const FilterButtonText = styled.Text`
  color: ${props => props.$isSelected ? '#fff' : '#000'};
`;

// estilo do botão para limpar os filtros
export const ClearButton = styled.TouchableOpacity`
  padding: 8px;
  margin: 4px;
`;

// estilo do texto do botão de limpar filtros
export const ClearButtonText = styled.Text`
  color: ${colors.clear};
  font-weight: bold;
`;

// estilo do 'loading'
export const LoadingIndicator = styled.ActivityIndicator.attrs({
  size: 'large'
})`
  margin-vertical: 20px;
`;