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
route.get('/cadastro/index', registerController.index);
route.post('/login/validation', loginController.validation);
route.get('/login/logout', loginController.logout);
route.post('/cadastro/register', registerController.register);

// rotas de contato
route.get('/contato/index', loginRequired, contatoController.index);
route.post('/contato/create', contatoController.create);
route.get('/contato/index/:id', contatoController.update);
route.get('/contato/delete/:id', contatoController.delete);
 
module.exports = route;
