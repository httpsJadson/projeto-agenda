const express = require('express');
const route = express.Router();

const homeController = require('./src/controllers/homeController');
const loginController = require('./src/controllers/loginController');
const registerController = require('./src/controllers/registerController');
const contatoController = require('./src/controllers/contatoController');

const { loginRequired } = require('./src/middlewares/middleware');

// Rotas da home
route.get('/', homeController.index);

//rotas de login e cadastro
route.get('/login/index', loginController.index);
route.get('/cadastro/index', registerController.index); // Create
route.post('/login/validation', loginController.validation); //Read
route.get('/login/logout', loginController.logout); // Delete da session
route.post('/cadastro/register', registerController.register); // Create

// rotas de contato
route.get('/contato/index', loginRequired, contatoController.index);

// Rotas do CRUD
route.post('/contato/create', contatoController.create); //Create
route.get('/contato/index/:id', contatoController.updateRender); // Read
route.post('/contato/update/:id', contatoController.update); // Update
route.get('/contato/delete/:id', contatoController.delete); //Delete
 
module.exports = route;
