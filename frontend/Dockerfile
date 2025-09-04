FROM node:24-alpine

WORKDIR /app

COPY ./app /app

# Copy only package files first for better caching
# COPY ./app/package*.json ./

# Install dependencies
# RUN npm ci

RUN npm install -g @angular/cli

RUN npm install

EXPOSE 4200

CMD ng serve --host 0.0.0.0 --poll=500