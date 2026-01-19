# imagem base
FROM node:20-alpine

# diretório de trabalho dentro do container
WORKDIR /app

# copia os arquivos de dependência
COPY package*.json ./

# instala dependências
RUN npm install

# copia o restante do projeto
COPY . .

# expõe a porta da aplicação
EXPOSE 3001

# comando para rodar a aplicação
CMD ["npm", "run", "dev"]
