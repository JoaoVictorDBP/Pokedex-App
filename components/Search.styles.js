import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do container
export const ContainerStyle = styled.View`
  flex-direction: row;
  align-items: center;
  height: 40px;
  margin: 12px;
  border-width: 1px;
  border-color: ${colors.searchContainer};
  border-radius: 8px;
  padding-horizontal: 12px;
  background-color: white;
`;

// estilo do texto digitado
export const InputStyle = styled.TextInput`
  flex: 1;
  height: 100%;
  font-size: 14px;
  color: ${colors.text};
  outlineStyle: none;
`;

// estilo do icone de 'lupa'
export const SearchIconStyle = styled.Image`
  width: 25px;
  height: 25px;
  margin-right: 8px;
  tint-color: ${colors.textLight};
`;