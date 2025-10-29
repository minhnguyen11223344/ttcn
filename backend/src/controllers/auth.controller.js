const svc = require('../services/auth.service');
exports.login = async (req,res) => {
  const { username, password } = req.body||{};
  if(!username || !password) return res.status(400).json({error:'missing_body'});
  try{
    const data = await svc.login(username, password);
    if(!data) return res.status(401).json({error:'invalid_user_or_pass'});
    res.json(data); // { token, role, display_name, username, student_code, faculty_code }
  }catch(e){ console.error(e); res.status(500).json({error:'auth_error'}); }
};
