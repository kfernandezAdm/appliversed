const path = require('path');
const express = require('express');
const cors = require('cors');
const debug = require('debug')('c:i:');
const { guard } = require('./controllers/auth');
const session = require('express-session');
const FileStore = require('session-file-store')(session);
const sequelize = require('./models').sequelize;

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
}));

app.use(session({
  store: new FileStore(),
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: true },
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/dashboard', express.static(path.join(__dirname, 'dashboard_client', 'build')));


app.engine('.html', require('ejs').__express);
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'html');



sequelize.sync()
  .then(() => {
    console.log('Database & tables created!');
  });

const routers = require('./routers');

// debug(path.join(__dirname, 'public'));
// console.log('Serving React from:', path.join(__dirname, 'dashboard_client'));



app.use("/", routers);
// app.get('/dashboard/*', guard, (req, res) => {
//   console.log('inside dashboard');
//   res.sendFile(path.join(__dirname, 'dashboard_client', 'build', 'index.html'));
// });

// Handle 404 errors
app.use((req, res, next) => {
  res.status(404).render('404');
  next();
});

// Error-handling middleware
app.use((err, req, res, next) => {
  debug('ERROR FOUND:', err);  // Log the error using 'debug'
  res.status(500).send('Internal Server Error'); // Send a response to the client
});

module.exports = app;
