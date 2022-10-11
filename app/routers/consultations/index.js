const router = require('express').Router();

const ctrl = require('../../controllers/services/consultations.js');

router.get('/', ctrl.getConsultationsPage);

router.post('/', ctrl.postConsultationForm);

module.exports = router;