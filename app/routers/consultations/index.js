const router = require('express').Router();

const ctrl = require('../../controllers/services/consultations.js');

router.get('/', ctrl.getConsultationsPage);

router.post('/', ctrl.postConsultationForm);

router.get('/services', ctrl.getServicesPage);

router.get('/services/:slug', ctrl.getServicePage)

module.exports = router;