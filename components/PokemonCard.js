import { getId } from './GetId';
import { PokemonTypeBadge } from './PokemonTypeBadge';
import { CardStyle, PokemonImageStyle, TextContainerStyle, PokemonNameStyle, ChevronIconStyle, BadgeRowStyle } from './PokemonCard.styles';
import { icons } from '../assets/icons';

// função para imprimir o card de cada pokemon na página da lista
export function PokemonCard({ item, navigation }) {
  // armazena id e imagem de cada pokemon
  const id = getId(item.url);
  const linkImagem = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <CardStyle 
      // ao clicar no card (qualquer local) é direcionado para a página de detalhes daquele pokemon
      onPress={() => {
        navigation.navigate('Details', { pokemon: item });
      }}
    > 
      <PokemonImageStyle source={{ uri: linkImagem }} />
      
      <TextContainerStyle>
        <PokemonNameStyle>
          {item.name}
        </PokemonNameStyle>
        
        {/* imprime os tipos de cada pokemon */}
        <BadgeRowStyle>
          {item.types && item.types.map((t, index) => (
            <PokemonTypeBadge key={index} typeName={t.type.name} variant="small" />
          ))}
        </BadgeRowStyle>
      </TextContainerStyle>
      {/* o icone 'chevron' serve para sinalizar que o card é interativo */}
      <ChevronIconStyle source={icons.chevron} />
    </CardStyle>
  );
}