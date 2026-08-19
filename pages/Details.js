import * as React from 'react';

import { getId } from '../components/GetId';
import { PokemonTypeBadge } from '../components/PokemonTypeBadge'; 
import { PokemonStatRow } from '../components/PokemonStatRow'; 
import { SharePokemon } from '../components/SharePokemon';
import {
  DetailsScrollContainer,
  LoadingIndicator,
  LoadingContainer,
  HeaderBlock,
  PokemonNameTitle,
  BadgeRow,
  ImageCenterWrapper,
  PokemonImage,
  WhiteCardContent,
  MetricsRow,
  MetricColumn,
  MetricValue,
  MetricLabel,
  VerticalDivider,
  BaseStatsTitle
} from './Details.styles';

// função para criar a página de detalhes de cada pokemon
export function Details({ route }) {
  const { pokemon } = route.params; // controla dados básicos enviados via rota para renderização
  const [loading, setLoading] = React.useState(true); // controla fluxo visual de carregamento
  const [details, setDetails] = React.useState(null); // armazena dados complexos

  // armazena id e imagem de cada pokemon
  const id = getId(pokemon.url);
  const linkImagem = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  // carrega os detalhes de cada pokemon
  async function loadPokemonDetails() {
    try {
      const response = await fetch(pokemon.url); 
      const data = await response.json();
      setDetails(data); 
    } catch (error) {
      console.log("Ops, algo deu errado:", error);
    } finally {
      setLoading(false);
    }
  }

  // realiza requisição quando a página está montada
  React.useEffect(() => {
    loadPokemonDetails();
  }, []);

  // container de carregamento
  if (loading) {
    return (
      <LoadingContainer>
        <LoadingIndicator />
      </LoadingContainer>
    );
  }

  return (
    <DetailsScrollContainer>

      {/* nome e tipos do pokemon */}
      <HeaderBlock>
        <PokemonNameTitle>{pokemon.name}</PokemonNameTitle>
        
        <BadgeRow>
          {details && details.types.map((t, index) => (
            <PokemonTypeBadge key={index} typeName={t.type.name} variant="large" />
          ))}
        </BadgeRow>
      </HeaderBlock>

      {/* imagem do pokemon */}
      <ImageCenterWrapper>
        <PokemonImage source={{ uri: linkImagem }} />
      </ImageCenterWrapper>

      {/* card contendo peso, tamanho e 'stats' */}
      <WhiteCardContent>
        {details && (
          <>
            <MetricsRow>
              <MetricColumn>
                <MetricValue>{details.height / 10} m</MetricValue>
                <MetricLabel>HEIGHT</MetricLabel>
              </MetricColumn>

              <VerticalDivider />

              <MetricColumn>
                <MetricValue>{details.weight / 10} kg</MetricValue>
                <MetricLabel>WEIGHT</MetricLabel>
              </MetricColumn>
            </MetricsRow>

            <BaseStatsTitle>Base stats</BaseStatsTitle>

            {/* cria barra de 'stats' */}
            {details.stats.map((s, index) => (
              <PokemonStatRow key={index} stat={s} />
            ))}

            {/* cria botão de share */}
            <SharePokemon pokemonName={pokemon.name} details={details} />
          </>
        )}
      </WhiteCardContent>
    </DetailsScrollContainer>
  );
}