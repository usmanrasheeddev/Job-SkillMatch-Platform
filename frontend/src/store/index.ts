// Simple lightweight global state store placeholder

export interface AppState {
  user: { id: string; role: string; name: string } | null;
  theme: 'light' | 'dark';
}

export const initialState: AppState = {
  user: null,
  theme: 'light',
};
