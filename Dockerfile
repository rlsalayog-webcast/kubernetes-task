# ==========================================
# STAGE 1: Build & Test
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency manifests first to leverage Docker cache
COPY package.json package-lock.json ./

# Install ALL dependencies (including devDependencies like Jest/Vite)
RUN npm ci

# Copy the rest of the application code
COPY . .

# Run your Jest tests. 
# If tests fail, the Docker build fails (perfect for CI/CD safety).
RUN npm run test -- --watchAll=false --passWithNoTests

# Accept build arguments to inject branch-specific variables (e.g. dev, staging, prod)
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Build the optimized production static files (creates the /app/dist folder)
RUN npm run build

# ==========================================
# STAGE 2: Production Web Server
# ==========================================
FROM nginx:alpine

# Copy the static build output from Stage 1 to Nginx's public folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 (standard HTTP port for Nginx)
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]