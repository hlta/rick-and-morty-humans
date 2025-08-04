import { useQuery } from '@tanstack/react-query';
import { fetchCharacterById } from './api';
import { fetchCharacters } from './api';

export const useHumanCharacters = (page: number, name?: string) => {
  return useQuery({
    queryKey: ['humanCharacters', page, name],
    queryFn: async () => {
      const data = await fetchCharacters(page, name);
      // Server now returns only humans, no need for client-side filtering
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
};


export const useCharacterById = (id: number) => {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterById(id),
  });
};