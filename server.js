const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || '4000';

app.listen(PORT, function () {
  console.log('listening on port ' + PORT);
});