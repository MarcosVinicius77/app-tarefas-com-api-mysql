const express = require('express');
const app = express();
const usuariosRoutes = require('./routes/usuarios');
const produtosRoutes = require('./routes/produtos');

app.use(express.json());

app.use('/usuarios', usuariosRoutes);
app.use('/produtos', produtosRoutes);

app.listen(3000, () => {
  console.log('API rodando em http://localhost:3000');
});
