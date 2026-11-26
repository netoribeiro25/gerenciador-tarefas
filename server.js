const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const tarefas = [
  { id: 1, titulo: 'Estudar JavaScript', feita: false },
  { id: 2, titulo: 'Fazer o portfólio', feita: false }
];

app.get('/', (req, res) => {
  res.send('Servidor funcionando!');
});

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});


app.post('/tarefas', (req, res) => {
    const novaTarefa = {
        id: tarefas.length +1,
        titulo: req.body.titulo,
        feita: false
    };
    
tarefas.push(novaTarefa);
res.status(201).json(novaTarefa);    
});

app.listen(3000, () => {
  console.log('Rodando em http://localhost:3000');
});