const cors = require('cors');
const ORIGIN = process.env.FRONTEND_ORIGIN || 'http://127.0.0.1:5173';
module.exports = cors({ origin: ORIGIN, credentials: true });
