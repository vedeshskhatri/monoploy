FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY frontend/ ./frontend/
COPY backend/ ./backend/
COPY shared/ ./shared/

# Install dependencies
RUN npm install

# Build frontend
RUN npm run build -w frontend

# Set environment
ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

CMD ["npm", "start"]
