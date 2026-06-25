import axios from 'axios';

const pokeApi = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  timeout: 10000,
});

export async function getPokemonList(offset: number, limit: number = 20) {
  const response = await pokeApi.get('/pokemon', {
    params: { offset, limit },
  });
  return response.data;
}

export async function getPokemonByName(name: string) {
  const response = await pokeApi.get(`/pokemon/${name.toLowerCase()}`);
  return response.data;
}

export async function getTypeList() {
  const response = await pokeApi.get('/type');
  return response.data;
}

export async function getPokemonByType(type: string) {
  const response = await pokeApi.get(`/type/${type}`);
  return response.data;
}

export default pokeApi;
