import express from 'express';
import connection from "./config/sequelize-config.js"
import Personagem from "./models/Personagem.js"
import routes from "./routes/routes.js"

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
// permite receber dados atraves do formulario
app.use(express.urlencoded({ extended: true}))
app.use(express.json())
// pasta com arquivos estaticos
app.use(express.static('public'));

app.use(express.static('public'));
// ativando rotas
app.use('/', routes);

connection.sync({force: false})
.then(() => {
  console.log("Banco de dados sincronizado e tabelas prontas!");
  
  Personagem.sync({alter: true})
  
  app.listen(3000, () => {

    console.log('Servidor rodando em http://localhost:3000');
  });
  
})
.catch((error) => {
  console.log("Erro ao sincronizar com o banco: ",  error);
});
