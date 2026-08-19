import { colors } from '../theme/colors';
import { BadgeContainerStyle, BadgeTextStyle } from './PokemonTypeBadge.styles';

// função para coletar badges de tipo de cada pokemon
export function PokemonTypeBadge({ typeName, variant = 'small' }) {
  // pega as cores do arquivo 'theme/colors.js'
  const typeColor = colors[typeName.toLowerCase()] || colors.normal;
  const isLarge = variant === 'large';

  return (
    <BadgeContainerStyle $typeColor={typeColor} $isLarge={isLarge}>
      <BadgeTextStyle $isLarge={isLarge}>
        {typeName}
      </BadgeTextStyle>
    </BadgeContainerStyle>
  );
}