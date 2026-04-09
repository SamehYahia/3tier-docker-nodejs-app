# Stage 1: Build
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL
RUN npm install
COPY . .

# السطر السحري اللي هيحل المشكلة 🪄
ENV NODE_OPTIONS=--openssl-legacy-provider

RUN npm run build

# باقي الملف زي ما هو...
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]