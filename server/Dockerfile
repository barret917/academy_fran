# Используем официальный образ Node.js
FROM node:16-alpine

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем все зависимости (включая devDependencies)
RUN npm install

# Копируем исходный код
COPY . .

# Собираем приложение
RUN npx tsc

# Указываем порт, который будет использовать приложение
EXPOSE 3001

# Команда для запуска приложения
CMD ["node", "dist/index.js"]
