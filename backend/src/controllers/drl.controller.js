const svc = require('../services/drl.service');
exports.getCriteria = async (req,res)=> {
  if(!req.query.term) return res.status(400).json({error:'missing_term'});
  try{ res.json(await svc.getCriteria(req.query.term)); }
  catch(e){ console.error(e); res.status(500).json({error:'db_error'}); }
};

exports.getSelf = async (req,res)=> {
  const { student_code, term } = req.query||{};
  if(!student_code || !term) return res.status(400).json({error:'missing_params'});
  try{ res.json(await svc.getSelf(student_code, term)); }
  catch(e){ console.error(e); res.status(500).json({error:'db_error'}); }
};

exports.postSelf = async (req,res)=> {
  const { student_code, term_code, items } = req.body||{};
  if(!student_code || !term_code || !Array.isArray(items)) return res.status(400).json({error:'missing_body'});
  try{ res.json(await svc.saveSelf(student_code, term_code, items)); }
  catch(e){ console.error(e); res.status(500).json({error:'db_error'}); }
};
