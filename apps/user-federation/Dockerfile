FROM node:20-alpine
WORKDIR /app
COPY dist .
RUN npm install --production
CMD ["node", "main.js"]
