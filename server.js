require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');

/* 🔥 LIVE RELOAD */
if (process.env.NODE_ENV === 'development') {
  const livereload = require('livereload');
  const connectLivereload = require('connect-livereload');

  const liveReloadServer = livereload.createServer();
  liveReloadServer.watch(path.resolve(__dirname, 'src'));

  liveReloadServer.server.once('connection', () => {
    setTimeout(() => {
      liveReloadServer.refresh('/');
    }, 100);
  });

  app.use(connectLivereload());
}

/* resto normal */
const mongoose = require('mongoose');
mongoose.connect(process.env.CONNECTION_STRING)
  .then(() => app.emit('db_connected'))
  .catch(e => console.log(e));

const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
const routes = require('./routes');
const helmet = require('helmet');
const csrf = require('csurf');
const { middlewareGlobal, checkCsrfError, csrfMiddleware } = require('./src/middlewares/middleware');

app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, 'public')));

app.use(session({
  secret: 'akasdhasdhasdhasd',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.CONNECTION_STRING,
    collectionName: 'sessions'
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true
  }
}));

app.use(flash());

app.set('views', path.resolve(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

app.use(csrf());
app.use(middlewareGlobal);
app.use(checkCsrfError);
app.use(csrfMiddleware);
app.use(routes);

app.on('db_connected', () => {
  app.listen(3000, () => {
    console.log('Acessar http://localhost:3000');
  });
});
