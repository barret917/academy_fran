FROM node:18-alpine

WORKDIR /app

# Копируем package.json и lock-файлы
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем остальные файлы
COPY . .

# Собираем проект (вместо npx tsc)
RUN npm run build

# Проверяем, что сборка прошла успешно
RUN ls -la /app/dist

EXPOSE 3001

CMD ["npm", "start"] 