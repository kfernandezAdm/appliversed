const router = require('express').Router();

const ctrl = require('../../controllers/offers');

router.get('/', ctrl.getOffersPage);

module.exports = router;