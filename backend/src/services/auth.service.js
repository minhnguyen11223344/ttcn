const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');
exports.login = async (username, password) => {
  const q = await pool.query(`
    SELECT username,password_hash,display_name,role_code,student_code,faculty_code,is_active
    FROM auth.user_account WHERE username=$1
  `, [username.trim()]);
  if(!q.rowCount || q.rows[0].is_active !== true) return null;
  const u = q.rows[0];
  const ok = u.password_hash?.startsWith('$2')
    ? await bcrypt.compare(password, u.password_hash)
    : password === u.password_hash;
  if(!ok) return null;
  return {
    token: 'demo-token',
    role: u.role_code, display_name: u.display_name, username: u.username,
    student_code: u.student_code || null, faculty_code: u.faculty_code || null
  };
};
