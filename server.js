const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const tarefas = [
  { id: 1, titulo: 'Estudar JavaScript', feita: false },
  { id: 2, titulo: 'Fazer o portfólio', feita: false }
];

let proximoId = 3;

app.get('/', (req, res) => {
  res.send('Servidor funcionando!');
});

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

app.post('/tarefas', (req, res) => {
  const novaTarefa = {
    id: proximoId++,
    titulo: req.body.titulo,
    feita: false
  };
  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

app.put('/tarefas/:id', (req, res) => {
  const tarefa = tarefas.find(t => t.id === Number(req.params.id));

  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }

  tarefa.feita = req.body.feita;
  res.json(tarefa);
});

app.delete('/tarefas/:id', (req, res) => {
  const posicao = tarefas.findIndex(t => t.id === Number(req.params.id));

  if (posicao === -1) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }

  tarefas.splice(posicao, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('Rodando em http://localhost:3000');
});