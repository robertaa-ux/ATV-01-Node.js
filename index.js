const express = require('express');
const app = express();

const routes = require('./routes/routes');

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.use('/', routes);

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});