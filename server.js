const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || '4000';
const HOST = process.env.HOSTNAME || 'localhost'

app.listen(PORT, HOST);