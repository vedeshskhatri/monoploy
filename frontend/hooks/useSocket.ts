import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import io, { Socket } from 'socket.io-client';

interface UseSocketResult {
  socket: Socket | null;
  isConnected: boolean;
  error: string | null;
}

export const useSocket = (): UseSocketResult => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addNotification } = useGameStore();

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';

    try {
      socketRef.current = io(wsUrl, {
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      socketRef.current.on('connect', () => {
        setIsConnected(true);
        setError(null);
        console.log('✅ Socket connected');
      });

      socketRef.current.on('disconnect', () => {
        setIsConnected(false);
        console.log('❌ Socket disconnected');
      });

      socketRef.current.on('error', (err) => {
        setError(err);
        console.error('🔴 Socket error:', err);
        addNotification({
          id: Math.random().toString(),
          type: 'error',
          message: 'Connection error occurred',
          timestamp: new Date(),
          read: false,
        });
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [addNotification]);

  return {
    socket: socketRef.current,
    isConnected,
    error,
  };
};

export const useGameSocket = () => {
  const { socket, isConnected } = useSocket();
  const gameStore = useGameStore();

  const emit = (event: string, data?: any) => {
    if (socket && isConnected) {
      socket.emit(event, data);
    } else {
      console.warn('Socket not connected');
    }
  };

  const on = (event: string, callback: (data: any) => void) => {
    if (socket) {
      socket.on(event, callback);
      return () => socket.off(event, callback);
    }
  };

  return {
    socket,
    isConnected,
    emit,
    on,
  };
};
