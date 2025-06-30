# Dockerfile

FROM node:20

# Робоча директорія всередині контейнера
WORKDIR /app

# Копіюємо лише залежності спочатку (кешування)
COPY package*.json ./
RUN npm install

# Копіюємо увесь проєкт
COPY . .

# Генеруємо Prisma клієнт
RUN npx prisma generate

# Компіляція TypeScript
RUN npm run build

# Порт, який слухає бекенд
EXPOSE 3000

# Запуск додатку
CMD ["node", "dist/index.js"]
