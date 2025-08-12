FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ENV PORT=1535

EXPOSE 1535

CMD [ "npm", "start" ]