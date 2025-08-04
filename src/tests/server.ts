import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

export const handlers = [
  http.get(`${API_BASE_URL}${API_ENDPOINTS.characters}`, ({ request }) => {
    const url = new URL(request.url);
    const species = url.searchParams.get('species');
    const name = url.searchParams.get('name');
    
    // If species filter is applied, return only humans
    if (species === 'Human') {
      // Handle search with no results
      if (name && name.trim() && !['rick', 'morty', 'summer'].some(n => name.toLowerCase().includes(n))) {
        return new HttpResponse(
          JSON.stringify({ error: 'There is nothing here' }),
          { status: 404 }
        );
      }
      return HttpResponse.json({
        info: {
          count: 2,
          pages: 1,
          next: null,
          prev: null,
        },
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            species: 'Human',
            status: 'Alive',
            origin: { name: 'Earth' },
            location: { name: 'Citadel of Ricks' },
            image: '',
            created: new Date().toISOString(),
          },
          {
            id: 2,
            name: 'Morty Smith',
            species: 'Human',
            status: 'Alive',
            origin: { name: 'Earth' },
            location: { name: 'Earth' },
            image: '',
            created: new Date().toISOString(),
          },
        ],
      });
    }
    
    // Default response (for backward compatibility)
    return HttpResponse.json({
      info: {
        count: 2,
        pages: 1,
        next: null,
        prev: null,
      },
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
          species: 'Human',
          status: 'Alive',
          origin: { name: 'Earth' },
          location: { name: 'Citadel of Ricks' },
          image: '',
          created: new Date().toISOString(),
        },
        {
          id: 2,
          name: 'Morty Smith',
          species: 'Human',
          status: 'Alive',
          origin: { name: 'Earth' },
          location: { name: 'Earth' },
          image: '',
          created: new Date().toISOString(),
        },
      ],
    });
  }),

  http.get(`${API_BASE_URL}${API_ENDPOINTS.characters}/:id`, ({ params }) => {
    const { id } = params;

    if (id === '9999') {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json({
      id: Number(id),
      name: 'Summer Smith',
      species: 'Human',
      status: 'Alive',
      origin: { name: 'Earth (Replacement Dimension)' },
      location: { name: 'Earth (Replacement Dimension)' },
      image: '',
      created: new Date('2023-01-01').toISOString(),
    });
  }),
];

export const server = setupServer(...handlers);