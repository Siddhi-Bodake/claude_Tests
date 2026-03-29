const express = require('express');
const contactsRouter = require('./routes/contacts');

const app = express();
app.use(express.json());
app.use(contactsRouter);

module.exports = app;
