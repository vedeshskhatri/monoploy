import axios, { AxiosInstance } from 'axios';

const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Room endpoints
export const roomAPI = {
  create: (data: any) => api.post('/api/rooms', data),
  get: (roomId: string) => api.get(`/api/rooms/${roomId}`),
  join: (roomId: string, data: any) => api.post(`/api/rooms/${roomId}/join`, data),
  leave: (roomId: string, playerId: string) =>
    api.post(`/api/rooms/${roomId}/leave`, { playerId }),
  list: () => api.get('/api/rooms'),
  delete: (roomId: string) => api.delete(`/api/rooms/${roomId}`),
};

// Game endpoints
export const gameAPI = {
  start: (roomId: string) => api.post(`/api/games/${roomId}/start`, {}),
  getState: (gameId: string) => api.get(`/api/games/${gameId}`),
  rollDice: (gameId: string, playerId: string) =>
    api.post(`/api/games/${gameId}/roll-dice`, { playerId }),
  moveToken: (gameId: string, playerId: string, position: number) =>
    api.post(`/api/games/${gameId}/move-token`, { playerId, position }),
  buyProperty: (gameId: string, playerId: string, propertyId: string) =>
    api.post(`/api/games/${gameId}/buy-property`, { playerId, propertyId }),
  payRent: (gameId: string, fromPlayerId: string, toPlayerId: string, amount: number) =>
    api.post(`/api/games/${gameId}/pay-rent`, { fromPlayerId, toPlayerId, amount }),
};

// Analytics endpoints
export const analyticsAPI = {
  getPlayerStats: (playerId: string) => api.get(`/api/analytics/${playerId}`),
  getGameStats: (gameId: string) => api.get(`/api/analytics/game/${gameId}`),
  getLeaderboard: () => api.get('/api/analytics/leaderboard'),
};

// Trading endpoints
export const tradingAPI = {
  createTrade: (gameId: string, data: any) =>
    api.post(`/api/games/${gameId}/trades`, data),
  acceptTrade: (gameId: string, tradeId: string) =>
    api.post(`/api/games/${gameId}/trades/${tradeId}/accept`, {}),
  rejectTrade: (gameId: string, tradeId: string) =>
    api.post(`/api/games/${gameId}/trades/${tradeId}/reject`, {}),
  getTrades: (gameId: string) => api.get(`/api/games/${gameId}/trades`),
};

export default api;
