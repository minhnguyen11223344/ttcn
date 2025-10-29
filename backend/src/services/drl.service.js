const { pool } = require('../config/db');
const toNum = v => (v==null?null:Number(v));

exports.getCriteria = async (term) => {
  const optScore = 'score';
  const optOrder = 'display_order';
  const { rows } = await pool.query(`
    SELECT c.id, c.term_code, c.code, c.title, c.type, c.max_points, c.display_order,
      COALESCE((
        SELECT json_agg(row_to_json(x) ORDER BY x.display_order)
        FROM (
          SELECT o.id, o.label, o.${optScore} AS score, o.${optOrder} AS display_order
          FROM drl.criterion_option o WHERE o.criterion_id=c.id
        ) x
      ), '[]') AS options,
      NULLIF(regexp_replace(split_part(c.code,'.',1),'\\D','','g'),'')::int AS grp_order,
      NULLIF(regexp_replace(split_part(c.code,'.',2),'\\D','','g'),'')::int AS sub_order
    FROM drl.criterion c
    WHERE c.term_code=$1
    ORDER BY grp_order, sub_order NULLS LAST, COALESCE(c.display_order,999), c.id
  `,[term]);
  return rows;
};

exports.getSelf = async (student_code, term) => {
  const { rows } = await pool.query(`
    SELECT sa.criterion_id, sa.option_id, sa.text_value, sa.self_score,
           sa.is_hsv_verified, sa.hsv_note
    FROM drl.self_assessment sa
    JOIN ref.student st ON st.id = sa.student_id
    WHERE st.student_code=$1 AND sa.term_code=$2
    ORDER BY sa.criterion_id
  `,[student_code.trim(), term]);
  return rows;
};

exports.saveSelf = async (student_code, term_code, items) => {
  const client = await pool.connect();
  try{
    await client.query('BEGIN');
    const sid = await client.query(`SELECT id FROM ref.student WHERE student_code=$1`, [student_code.trim()]);
    if(!sid.rowCount) throw new Error('student_not_found');
    const student_id = sid.rows[0].id;

    for(const it of items){
      await client.query(`
        INSERT INTO drl.self_assessment
          (student_id, term_code, criterion_id, option_id, text_value, self_score, updated_at)
        VALUES ($1,$2,$3,$4,$5,$6, now())
        ON CONFLICT (student_id, term_code, criterion_id)
        DO UPDATE SET
          option_id=EXCLUDED.option_id, text_value=EXCLUDED.text_value,
          self_score=EXCLUDED.self_score, updated_at=now()
        WHERE drl.self_assessment.is_hsv_verified IS NOT TRUE
      `,[student_id, term_code, toNum(it.criterion_id),
         it.option_id==null?null:toNum(it.option_id), it.text_value ?? null, toNum(it.score)||0]);
    }
    await client.query('COMMIT');

    const r = await pool.query(`
      SELECT COALESCE(SUM(sa.self_score),0) AS total
      FROM drl.self_assessment sa
      JOIN ref.student st ON st.id = sa.student_id
      WHERE st.student_code=$1 AND sa.term_code=$2
    `,[student_code.trim(), term_code]);
    return { ok:true, total:Number(r.rows[0].total||0) };
  }catch(e){ await client.query('ROLLBACK'); throw e; }
  finally{ client.release(); }
};
