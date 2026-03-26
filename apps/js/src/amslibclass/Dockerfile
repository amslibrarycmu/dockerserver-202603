FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
# ติดตั้ง Library ทั้งหมดลงใน Container
RUN npm install 
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]