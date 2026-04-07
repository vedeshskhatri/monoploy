export const generateRoomCode = (length: number = 6): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const generatePlayerId = (): string => {
  return `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateNetWorth = (player: any, properties: any[]): number => {
  let total = player.cash;
  player.properties.forEach((propId: string) => {
    const prop = properties.find((p: any) => p.id === propId);
    if (prop) {
      const value = prop.purchasePrice * (prop.mortgage ? 0.5 : 1);
      total += value;
    }
  });
  return total;
};

export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const getPlayerColor = (index: number): string => {
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
  return colors[index % colors.length];
};
