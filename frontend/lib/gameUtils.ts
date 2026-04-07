export const generateRoomCode = (length: number = 6): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const calculateNetWorth = (cash: number, properties: any[], properties_data: any[]) => {
  let total = cash;
  properties.forEach((propId) => {
    const prop = properties_data.find((p) => p.id === propId);
    if (prop) {
      total += prop.purchasePrice * (1 - (prop.mortgaged ? 0.5 : 0));
    }
  });
  return total;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const calculateRent = (property: any, diceRoll: number): number => {
  if (property.type === 'utility') {
    return diceRoll * 4 * (property.owner ? 1 : 0);
  }
  if (property.type === 'railroad') {
    return 25 * (property.owner ? 1 : 0);
  }
  const baseRent = property.currentRent || 0;
  return baseRent * (1 + property.houses * 0.5 + property.hotels * 2);
};

export const isBoardPosition = (position: number): boolean => {
  return position >= 0 && position < 40;
};

export const getBoardPositionName = (position: number): string => {
  const positions = [
    'GO',
    'Mediterranean Ave',
    'Community Chest',
    'Baltic Ave',
    'Income Tax',
    'Reading Railroad',
    'Oriental Ave',
    'Chance',
    'Vermont Ave',
    'Connecticut Ave',
    'Just Visiting',
    'St. Charles Place',
    'Electric Company',
    'States Ave',
    'Virginia Ave',
    'Pennsylvania Railroad',
    'St. James Place',
    'Community Chest',
    'Tennessee Ave',
    'New York Ave',
    'Free Parking',
    'Kentucky Ave',
    'Chance',
    'Indiana Ave',
    'Illinois Ave',
    'B&O Railroad',
    'Atlantic Ave',
    'Ventnor Ave',
    'Water Works',
    'Marvin Gardens',
    'Go To Jail',
    'Pacific Ave',
    'North Carolina Ave',
    'Community Chest',
    'Pennsylvania Ave',
    'Short Line',
    'Chance',
    'Park Place',
    'Luxury Tax',
    'Boardwalk',
  ];
  return positions[position] || 'Unknown';
};

export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
