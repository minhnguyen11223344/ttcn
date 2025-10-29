module.exports = (err,_req,res,_next)=>{
  console.error('UNCAUGHT ERROR:', err);
  res.status(500).json({error:'internal_error'});
};
