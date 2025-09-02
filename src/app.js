const express = require('express');
const cors = require('cors');
const animesRoutes = require('./routes/animes');
const usersRoutes = require('./routes/users');
const authRoutes = require('./routes/auth');
const messagesRoutes = require('./routes/messages')
const Sentry = require('./config/sentry')
require('./models');

const app = express();

app.use(cors())
app.use(express.json());

app.use(animesRoutes);
app.use(usersRoutes);
app.use(authRoutes);
app.use(messagesRoutes);

Sentry.setupExpressErrorHandler(app);

module.exports = app;