import { nanoid } from 'nanoid';
import { Room } from '../models/Room.js';
import { generateRoomCode } from '../utils/gameUtils.js';

export class RoomService {
  async createRoom(name: string, hostPlayer: any, settings: any) {
    const roomId = nanoid(12);
    const code = generateRoomCode();

    const room = new Room({
      _id: roomId,
      code,
      name,
      host: hostPlayer,
      players: [hostPlayer],
      settings,
      capacity: settings.maxPlayersPerRoom || 8,
    });

    await room.save();
    return room.toObject();
  }

  async getRoomByCode(code: string) {
    const room = await Room.findOne({ code });
    return room?.toObject() || null;
  }

  async getRoomById(roomId: string) {
    const room = await Room.findById(roomId);
    return room?.toObject() || null;
  }

  async joinRoom(roomId: string, player: any) {
    const room = await Room.findById(roomId);
    if (!room) throw new Error('Room not found');

    if (room.players.length >= room.capacity) {
      throw new Error('Room is full');
    }

    room.players.push(player);
    room.updatedAt = new Date();
    await room.save();

    return room.toObject();
  }

  async leaveRoom(roomId: string, playerId: string) {
    const room = await Room.findById(roomId);
    if (!room) throw new Error('Room not found');

    room.players = room.players.filter((p: any) => p.id !== playerId);

    if (room.players.length === 0) {
      await Room.deleteOne({ _id: roomId });
      return null;
    }

    // Transfer host if needed
    if (room.host.id === playerId) {
      room.host = room.players[0];
    }

    room.updatedAt = new Date();
    await room.save();

    return room.toObject();
  }

  async updateRoomStatus(roomId: string, status: string) {
    const room = await Room.findById(roomId);
    if (!room) throw new Error('Room not found');

    room.status = status;
    room.updatedAt = new Date();
    await room.save();

    return room.toObject();
  }

  async kickPlayer(roomId: string, playerId: string) {
    return this.leaveRoom(roomId, playerId);
  }

  async listPublicRooms() {
    const rooms = await Room.find({
      isPublic: true,
      status: 'waiting',
    }).lean();

    return rooms;
  }

  async deleteRoom(roomId: string) {
    await Room.deleteOne({ _id: roomId });
  }
}

export default new RoomService();
