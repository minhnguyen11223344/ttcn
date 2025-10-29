const r = require('express').Router();
const c = require('../controllers/drl.controller');
r.get('/criteria', c.getCriteria);
r.get('/self',     c.getSelf);
r.post('/self',    c.postSelf);
module.exports = r;
