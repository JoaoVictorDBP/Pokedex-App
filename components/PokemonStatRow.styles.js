import styled from 'styled-components/native';
import { colors } from '../theme/colors';

// estilo do container com os 'stats'
export const RowContainerStyle = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
`;

// estilo do texto (labels)
export const LabelStyle = styled.Text`
  width: 70px;
  font-size: 14px;
  color: ${colors.textLight};
  text-transform: capitalize;
`; 

// estilo dos valores de 'stats'
export const ValueStyle = styled.Text`
  width: 40px;
  font-size: 14px;
  font-weight: bold;
  color: ${colors.text};
  text-align: right;
  margin-right: 15px;
`;

// estilo da barra de 'stats'
export const ProgressBarTrack = styled.View`
  flex: 1;
  height: 4px;
  background-color: ${colors.barTrack};
  border-radius: 2px;
`;

// estilo do preenchimento da barra de 'stats'
export const ProgressBarFill = styled.View`
  height: 100%;
  background-color: ${colors.barFill};
  border-radius: 2px;
  width: ${props => props.$width}; /* passa a largura calculada dinamicamente via prop */
`;