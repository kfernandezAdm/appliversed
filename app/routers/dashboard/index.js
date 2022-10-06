const router = require('express').Router();
const ctrl = require('../../controllers/dashboard');

router.get('/', ctrl.getDashboardPage);


module.exports = router;