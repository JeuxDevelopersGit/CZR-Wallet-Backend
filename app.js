const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');

const walletRoutes = require('./routes/walletRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');
const notFound = require('./middleware/notFound');

const app = express();

/* Global Middleware */
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

/* Routes */
app.use('/api/wallet', walletRoutes);

/* Error Handling */
app.use(notFound);
app.use(errorMiddleware);

module.exports = app;