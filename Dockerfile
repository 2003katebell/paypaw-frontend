FROM node:24.3.0-bookworm-slim
 
WORKDIR /app
 
COPY package.json ./
COPY package-lock.json ./
 
RUN npm install
 
COPY . .
 
RUN npm run build

EXPOSE 3000
 
CMD [ "npm", "run", "start" ]




