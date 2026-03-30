FROM node:14-alpine AS build
WORKDIR /app
COPY package.json .
RUN npm install
COPY public ./public
COPY src ./src
ARG REACT_APP_API_URL=http://localhost:8081/api
ENV REACT_APP_API_URL=$REACT_APP_API_URL
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
