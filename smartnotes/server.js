const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
const logger = require('./middleware/logger');

app.use(cors());
app.use(bodyParser.json());
app.use(logger);
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(3000, () => console.log('Server running on port 3000'));
