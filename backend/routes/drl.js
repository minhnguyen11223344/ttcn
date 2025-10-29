const express = require('express');
const drlController = require('../controllers/drlController');
const router = express.Router();

router.get('/criteria', drlController.getCriteria);
router.get('/self', drlController.getSelfAssessment);
router.post('/self', drlController.saveSelfAssessment);
router.get('/history', drlController.getStudentHistory);

module.exports = router;