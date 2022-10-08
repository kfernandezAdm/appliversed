const path = require('path');

const express = require('express');
//const morganD = require('morgan-debug');
const debug = require('debug')('c:i:');


const app = express();

app.engine('.html', require('ejs').__express);
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'html');

app.use(morganD('db:request', 'dev'));

const routers = require('./routers');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '/public')));
debug(path.join(__dirname, 'public'));

app.use("/", routers)


app.use((req, res, next) => {
  res.status(404).render('404');
  next();
});

app.use((err, req, res, next) => {
  error('ERROR FOUND:', err);
  res.status(500);
  next();
});

module.exports = app;