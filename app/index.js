// app.js

const path = require('path');
const express = require('express');
const cors = require('cors');
const debug = require('debug')('c:i:');
const helmet = require('helmet');
const { guard } = require('./controllers/auth');
const session = require('express-session');
const FileStore = require('session-file-store')(session);
const sequelize = require('./models').sequelize;
const app = express();
require('dotenv').config();

// Use Helmet to set secure HTTP headers
app.use(helmet());

// Enforce HTTPS in production
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    // For reverse proxies like Nginx
    if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
      next();
    } else {
      res.redirect(`https://${req.headers.host}${req.url}`);
    }
  });
}

// CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
}));

// Session management
let sessionStore;
if (process.env.NODE_ENV === 'production') {
  // Use RedisStore in production
  const RedisStore = require('connect-redis')(session);
  const redis = require('redis');
  const redisClient = redis.createClient({
    url: process.env.REDIS_URL, // Ensure REDIS_URL is set in your environment variables
  });
  redisClient.connect().catch(console.error);

  sessionStore = new RedisStore({ client: redisClient });
} else {
  // Use FileStore in development
  sessionStore = new FileStore();
}

const fileStoreOptions = {
  path: path.join(__dirname, 'sessions'), // Ensure this path exists
};

app.use(session({
  store: new FileStore(fileStoreOptions),
  secret: process.env.SESSION_SECRET || 'default_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24, // 1 day
  },
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine setup
app.engine('.html', require('ejs').__express);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'html');

// Serve static files with guard middleware
const dashboardBuildPath = process.env.NODE_ENV === 'production'
  ? path.join(__dirname, 'dashboard', 'build')
  : path.join(__dirname, 'dashboard_client', 'build');

app.use('/dashboard', guard, express.static(dashboardBuildPath));
app.use(express.static(path.join(__dirname, 'public')));

// Database synchronization (use migrations in production)
if (process.env.NODE_ENV !== 'production') {
  sequelize.sync()
    .then(() => {
      console.log('Database & tables created!');
    })
    .catch((error) => {
      console.error('Database synchronization failed:', error);
    });
}

const routers = require('./routers');
app.use('/', routers);

// Dashboard route
app.get('/dashboard/*', guard, (req, res) => {
  res.sendFile(path.join(dashboardBuildPath, 'index.html'));
});

if (process.env.NODE_ENV !== 'production') {
  console.log('Running in development mode');
}

// Handle 404 errors
app.use((req, res) => {
  res.status(404).render('404');
});

// Error-handling middleware
app.use((err, req, res, next) => {
  debug('ERROR FOUND:', err);
  if (process.env.NODE_ENV === 'development') {
    res.status(err.status || 500).send(err.message);
  } else {
    res.status(500).send('Internal Server Error');
  }
});

module.exports = app;
