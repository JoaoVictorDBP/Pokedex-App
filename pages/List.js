import * as React from 'react';
import { FlatList } from 'react-native';

import { Search } from '../components/Search'; 
import { PokemonCard } from '../components/PokemonCard'; 
import { icons } from '../assets/icons'; 
import {
  MainContainer,
  SearchRow,
  SearchWrapper,
  FilterIconButton,
  FilterIcon,
  FilterMenuContainer,
  FilterButton,
  FilterButtonText,
  ClearButton,
  ClearButtonText,
  LoadingIndicator
} from './List.styles';

// função para criar a página da lista de pokemon
export function List(props) {
  const [loading, setLoading] = React.useState(true); // controla fluxo visual de carregamento
  const [list, setList] = React.useState([]); // armazena dados simples dos pokemons (nome, url e tipos)
  const [searchText, setSearchText] = React.useState(''); // armazena texto digitado na pesquisa
  const [selectedTypes, setSelectedTypes] = React.useState([]); // armazena os tipos selecionados para o filtro
  const [showFilterMenu, setShowFilterMenu] = React.useState(false); // controla exibição do menu de filtros

  // lista de tipos disponíveis para filtragem
  const availableTypes = ['normal', 'fire', 'water', 'grass' , 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'fairy', 'steel'];
 
  async function loadPokemons() {
    try {
      // busca a lista inicial dos pokemon
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
      const data = await response.json();
      
      const results = [];
      const batchSize = 15; // define o tamanho do lote para não congestionar a rede

      // processa as URLs em pequenos grupos 
      for (let i = 0; i < data.results.length; i += batchSize) {
        const batch = data.results.slice(i, i + batchSize);
        
        const batchRequests = batch.map(async (pokemon) => {
          try {
            const detailResponse = await fetch(pokemon.url);
            const detailData = await detailResponse.json();
            return {
              name: pokemon.name,
              url: pokemon.url,
              types: detailData.types,
            };
          } catch (e) {
            // caso uma requisição específica falhe, o app não quebra
            return { name: pokemon.name, url: pokemon.url, types: [] };
          }
        });

        // aguarda o lote atual terminar antes de disparar o próximo
        const batchResults = await Promise.all(batchRequests);
        results.push(...batchResults);
      }

      setList(results);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  // realiza requisição quando a página está montada
  React.useEffect(() => {
    loadPokemons();
  }, []);

  // gerencia a seleção e remoção de tipos no filtro de busca
  const handleSelectType = (type) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  // filtra a lista em tempo real com base na pesquisa e nos tipos selecionados
  const filteredList = list.filter((pokemon) => {
    const matchesSearch = pokemon.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesType = selectedTypes.length === 0 || selectedTypes.every((type) => 
      pokemon.types.some((t) => t.type.name === type)
    );
    return matchesSearch && matchesType;
  });

  return (
    <MainContainer>
      {/* barra de pesquisa e botão de filtro */}
      <SearchRow>
        <SearchWrapper>
          <Search valor={searchText} aoMudarTexto={setSearchText} />
        </SearchWrapper>
        
        <FilterIconButton onPress={() => setShowFilterMenu(!showFilterMenu)}>
          <FilterIcon source={icons.config} />
        </FilterIconButton>
      </SearchRow>

      {/* menu de botões para filtrar por tipos */}
      {showFilterMenu && (
        <FilterMenuContainer>
          {availableTypes.map((type) => {
            const isSelected = selectedTypes.includes(type);
            return (
              <FilterButton
                key={type}
                onPress={() => handleSelectType(type)}
                $isSelected={isSelected}
              >
                <FilterButtonText $isSelected={isSelected}>{type}</FilterButtonText>
              </FilterButton>
            );
          })}
          
          {/* botão para limpar o filtro ativo */}
          {selectedTypes.length > 0 && (
            <ClearButton onPress={() => setSelectedTypes([])}>
              <ClearButtonText>Limpar</ClearButtonText>
            </ClearButton>
          )}
        </FilterMenuContainer>
      )}

      {/* container de carregamento */}
      {loading && <LoadingIndicator />}
      
      {/* listagem otimizada dos cards de pokemon */}
      <FlatList
        data={filteredList}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <PokemonCard item={item} navigation={props.navigation} />
        )}
      />
    </MainContainer>
  );
}