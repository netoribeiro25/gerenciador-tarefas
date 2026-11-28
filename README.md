# Gerenciador de Tarefas

Aplicação web para criar, listar, marcar como concluídas e apagar tarefas. O servidor (API) foi feito com Node.js e Express, e a página conversa com ele usando fetch.

## Funcionalidades

- Adicionar tarefa
- Listar tarefas
- Marcar como feita (e desmarcar)
- Apagar tarefa

## Tecnologias

- Node.js
- Express
- HTML e JavaScript (front-end sem framework)

## Como rodar

1. Baixe o projeto: `git clone https://github.com/netoribeiro25/gerenciador-tarefas.git`
2. Entre na pasta: `cd gerenciador-tarefas`
3. Instale as dependências: `npm install`
4. Ligue o servidor: `node server.js`
5. Abra http://localhost:3000 no navegador

## Rotas da API

| Método | Rota | O que faz |
|--------|------|-----------|
| GET | /tarefas | Lista todas as tarefas |
| POST | /tarefas | Cria uma tarefa (envie `{ "titulo": "texto" }`) |
| PUT | /tarefas/:id | Marca ou desmarca como feita (envie `{ "feita": true }`) |
| DELETE | /tarefas/:id | Apaga a tarefa |

## Observações

As tarefas ficam guardadas na memória do servidor, então são apagadas quando ele reinicia.

## Próximos passos

- Salvar as tarefas em um banco de dados
- Colocar o projeto online