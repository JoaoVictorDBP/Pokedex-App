import { RowContainerStyle, LabelStyle, ValueStyle, ProgressBarFill, ProgressBarTrack } from './PokemonStatRow.styles';

// função para coletar as informações de 'stats' dos pokemons
export function PokemonStatRow({ stat }) {
  let labelStatus = stat.stat.name;
  if (labelStatus === 'special-attack') labelStatus = 'Sp. Atk';
  if (labelStatus === 'special-defense') labelStatus = 'Sp. Def';

  // calculo com base nos 'stats' máximos da geração (mewtwo)
  const larguraCalculada = `${Math.min((stat.base_stat / 154) * 100, 100)}%`;

  return (
    <RowContainerStyle>
      <LabelStyle>{labelStatus}</LabelStyle>
      <ValueStyle>{stat.base_stat}</ValueStyle>
      <ProgressBarTrack>
        <ProgressBarFill $width={larguraCalculada} />
      </ProgressBarTrack>
    </RowContainerStyle>
  );
}