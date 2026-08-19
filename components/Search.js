import { icons } from '../assets/icons';
import { ContainerStyle, InputStyle, SearchIconStyle } from './Search.styles';

// função que cria uma barra de busca por nome
export function Search({ valor, aoMudarTexto }) {
  return (
    <ContainerStyle>
      {/* icone da lupa */}
      <SearchIconStyle source={icons.lupa} />
      {/* texto de placeholder */}
      <InputStyle 
        placeholder={'Search by name'}
        placeholderTextColor={'#737373'}
        value={valor}
        onChangeText={aoMudarTexto}
      />
    </ContainerStyle>
  );
}