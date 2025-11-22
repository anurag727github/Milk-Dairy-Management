const path = require('path');
const express = require('express');
const rootDir = require('./utils/pathUtil');

const app = express();

const user = require('./routes/user');
const search = require('./routes/search');
const download = require('./routes/download');
const display = require('./routes/display');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(rootDir, "public")));

app.use(user);
app.use(search);
app.use(download);
app.use(display);

app.listen(3010, (err) => {
  if (err) {
    return console.error('Error starting server:', err);
  }
  console.log('Server is running on port http://localhost:3010');
});
