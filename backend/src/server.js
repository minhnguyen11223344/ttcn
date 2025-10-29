require('dotenv').config();
const express = require('express');
const app = express();
const corsMw = require('./middleware/cors');
const logger = require('./middleware/requestLogger');
const errorMw = require('./middleware/error');

app.use(corsMw);
app.use(express.json({limit:'1mb'}));
app.use(logger);

app.get('/', (_req,res)=>res.send('DRL API running'));

app.use('/api', require('./routes'));   // mount all routes

app.use((_req,res)=>res.status(404).json({error:'not_found'}));
app.use(errorMw);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`API listening on ${PORT}`));
