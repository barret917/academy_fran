FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript to JavaScript
RUN npm run build

# Create uploads directory
RUN mkdir -p uploads/disciplines uploads/teachers

# Expose port
EXPOSE 3001

# Start the app with compiled JavaScript
CMD ["npm", "start"] 