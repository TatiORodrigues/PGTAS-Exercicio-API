# API de Login - PGATS Exercício

## Descrição
API REST simples para autenticação de usuários, com armazenamento em memória. Utilizada para aprendizado de testes automatizados e automação de API.

## Estrutura
- `controller/` - Lógica dos endpoints
- `service/` - Regras de negócio
- `model/` - Dados em memória
- `app.js` - Configuração da aplicação Express
- `server.js` - Inicialização do servidor
- `swagger/` - Documentação Swagger
- `test/` - Testes automatizados

## Instalação
```bash
npm install
```

## Executando a API
```bash
node server.js
```

## Documentação Swagger
Acesse [http://localhost:3000/api-docs](http://localhost:3000/api-docs) após iniciar o servidor.

## Executando os Testes
```bash
npm test
```

## Pipeline CI
Configure sua pipeline para rodar o comando `npm test`.

## Dependências
- express
- swagger-ui-express
- mocha
- chai
- sinon
- supertest

## Exemplo de Requisição
```json
POST /login
{
  "username": "admin",
  "password": "admin123"
}
```
