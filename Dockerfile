# Use Node.js official image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the backend code
COPY . .

# Expose backend port (change if needed)
EXPOSE 5000

# Start the backend server
CMD ["node", "server.js"]
