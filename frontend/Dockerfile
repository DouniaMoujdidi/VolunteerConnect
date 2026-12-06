# Étape 1 (build) : compile le front avec Node
FROM node:22-alpine AS build
WORKDIR /app

# Installe les dépendances (copiées avant le code pour profiter du cache Docker)
COPY package*.json ./
RUN npm ci

# Copie le code source puis génère le build de prod (dist/)
COPY . .
RUN npm run build

# Étape 2 (runtime) : image finale légère, sert uniquement les fichiers statiques
FROM nginx:1.27-alpine

# Copie les fichiers buildés et la conf Nginx (SPA + reverse proxy /api)
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Port HTTP du serveur
EXPOSE 80

# Lance Nginx au premier plan pour garder le conteneur actif
CMD ["nginx", "-g", "daemon off;"]
