Для запуска приложения необходимо установить:
- Node.js (https://nodejs.org/en/download/) (рекомендую v20.11.0 и выше)
- Docker (https://www.docker.com/get-started)
- Docker Compose (https://docs.docker.com/compose/install/)
- Git (https://git-scm.com/) (только для клонирования репозитория)

Выполните команду в терминале:
```
git clone https://github.com/NikolayBV/product-catalog.git
cd product-catalog
docker-compose up --build -d
```
Это запустит контейнеры с бэк-частью и бд в Docker.

Далее необходимо выполнить команду в терминале:
```
cd frontend
npm install
npm run start
```
Это запустит фронтенд-часть приложения.

Если Вы хотите запустить также фронтенд-часть приложения в докере, то раскомментируйте блок frontend в docker-compose.yml


PS:

 - Правильнее было бы еще NGINX контейнер поднять для проксирования.
 - nginx/default.conf

```
 server {
 listen 80;
 server_name localhost;

location / {
proxy_pass http://frontend:3000;
proxy_http_version 1.1;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection 'upgrade';
proxy_set_header Host $host;
proxy_cache_bypass $http_upgrade;
    }

location /api/ {
proxy_pass http://backend:3001/api/;
proxy_http_version 1.1;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection 'upgrade';
proxy_set_header Host $host;
proxy_cache_bypass $http_upgrade;
    }
}
```
- и в docker-compose.yml:
```
  nginx:
    image: nginx:alpine
    container_name: nginx
    ports:
      - "80:80"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - frontend
      - backend
    networks:
      - app-network
```

Вроде бы так