const router = require('express').Router();

const ctrl = require('../../controllers/services/appointments.js');

router.get('/', ctrl.getAppointmentsPage);

module.exports = router;