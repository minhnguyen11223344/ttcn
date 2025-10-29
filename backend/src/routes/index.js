const r = require('express').Router();
r.use('/auth',    require('./auth.routes'));
r.use('/drl',     require('./drl.routes'));
r.use('/teacher', require('./teacher.routes'));
r.use('/faculty', require('./faculty.routes'));
r.use('/admin',   require('./admin.routes'));
r.use('/class',   require('./class.routes'));
r.use('/hsv',     require('./hsv.routes'));
module.exports = r;
