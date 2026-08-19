import { Share } from 'react-native';
import { ButtonStyle, ButtonTextStyle } from './SharePokemon.styles';

// função para criar o botão de 'share'
export function SharePokemon({ pokemonName, details }) {
  async function handleShare() {
    try {
      {/* armazena os stats do pokemon */}
      const statusTexto = details.stats
        .map(s => {
          let name = s.stat.name;
          if (name === 'special-attack') name = 'Sp. Atk';
          if (name === 'special-defense') name = 'Sp. Def';
          return `${name.toUpperCase()}: ${s.base_stat}`;
        })
        .join('\n');

      {/* mensagem compartilhada */}
      const mensagem = `Olha esse Pokémon que encontrei na Pokédex!\n\nNome: ${pokemonName.toUpperCase()}\nAltura: ${details.height / 10} m\nPeso: ${details.weight / 10} kg\n\nStatus Base:\n${statusTexto}`;

      await Share.share({ message: mensagem });
    } catch (error) {
      console.log("Erro ao compartilhar:", error);
    }
  }

  return (
    <ButtonStyle onPress={handleShare}>
      <ButtonTextStyle>Share</ButtonTextStyle>
    </ButtonStyle>
  );
}