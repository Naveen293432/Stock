FROM node:18-slim

WORKDIR /app

# Install deps based on package.json, then copy rest and run dev server
COPY package*.json ./
RUN npm install --quiet --no-audit --no-fund

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
