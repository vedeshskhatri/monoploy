// Shared game constants
export const BOARD_SIZE = 40;
export const GO_POSITION = 0;
export const JAIL_POSITION = 10;
export const FREE_PARKING_POSITION = 20;
export const GO_TO_JAIL_POSITION = 30;

export const PLAYER_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];

export const BOARD_POSITIONS = [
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
  'Go to Jail',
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

export const SOCKET_EVENTS = {
  // Room events
  JOIN_ROOM: 'join-room',
  LEAVE_ROOM: 'leave-room',
  ROOM_UPDATED: 'room-updated',
  PLAYER_LEFT: 'player-left',

  // Game events
  START_GAME: 'start-game',
  GAME_STARTED: 'game-started',
  ROLL_DICE: 'roll-dice',
  DICE_ROLLED: 'dice-rolled',
  MOVE_TOKEN: 'move-token',
  TOKEN_MOVED: 'token-moved',
  BUY_PROPERTY: 'buy-property',
  PROPERTY_PURCHASED: 'property-purchased',
  PAY_RENT: 'pay-rent',
  RENT_PAID: 'rent-paid',

  // Trade events
  CREATE_TRADE: 'create-trade',
  TRADE_CREATED: 'trade-created',
  ACCEPT_TRADE: 'accept-trade',
  TRADE_ACCEPTED: 'trade-accepted',
  REJECT_TRADE: 'reject-trade',
  TRADE_REJECTED: 'trade-rejected',

  // Chat events
  SEND_MESSAGE: 'send-message',
  MESSAGE: 'message',

  // Error handling
  ERROR: 'error',
};
