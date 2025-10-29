const express = require('express');
const path = require('path');
const sequelize = require('./configs/database');
const routes = require('./routes');

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname)));

app.use('/', routes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../Frontend/public', 'index.html'));
});

sequelize.sync().then(() => {
  app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT));
});

module.exports = app;
