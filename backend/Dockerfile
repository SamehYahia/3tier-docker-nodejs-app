# Stage 1: Build (تحميل المكتبات)
FROM node:18-alpine AS build
WORKDIR /app

# نسخ ملفات التعريف أولاً للاستفادة من الـ Cache
COPY package*.json ./
RUN npm install

# نسخ باقي ملفات المشروع (models, routes, server.js)
COPY . .

# Stage 2: Production (الصورة النهائية الخفيفة)
FROM node:18-alpine
WORKDIR /app

# سحب المكتبات فقط من المرحلة الأولى
COPY --from=build /app/node_modules ./node_modules

# سحب ملفات الكود الأساسية فقط
COPY --from=build /app/server.js ./server.js
COPY --from=build /app/models ./models
COPY --from=build /app/routes ./routes

EXPOSE 5000
CMD ["node", "server.js"]