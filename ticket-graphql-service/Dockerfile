# Etapa 1: Construcción (Build)
FROM node:20-alpine AS builder
WORKDIR /app

# Copiamos archivos de dependencias
COPY package*.json ./
RUN npm install

# Copiamos el resto del código y compilamos TypeScript
COPY . .
RUN npm run build

# Etapa 2: Producción (Runtime)
FROM node:20-alpine
WORKDIR /app

# Copiamos solo lo necesario desde la etapa anterior
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
# Si tu app usa el archivo .env dentro del contenedor:
COPY .env ./

EXPOSE 4000

# Comando para arrancar la app (ajusta 'dist/index.js' según tu entry point)
CMD ["node", "dist/index.js"]