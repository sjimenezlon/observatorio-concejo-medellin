export type AutorMock = {
  id: string;
  nombre: string;
  partido: string;
  cargo: string;
  foto_url: string | null;
  email: string;
  iniciativas_count: number;
};

// Intentionally empty: authors come from the verified database.
export const MOCK_AUTORES: AutorMock[] = [];
