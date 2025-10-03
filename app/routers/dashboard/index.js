const router = require('express').Router();
const ctrl = require('../../controllers/dashboard');

const consultationsRouter = require('./consultations');
const servicesRouter = require('./services');

router.get('/', ctrl.getDashboardPage);

// Products JSON API
router.get('/products', ctrl.getProducts);
router.post('/products', ctrl.createProduct);
router.put('/products', ctrl.updateProduct);
router.delete('/products', ctrl.deleteProduct);

// Dashboard resources
router.use('/consultations', consultationsRouter);
router.use('/services', servicesRouter);

module.exports = router;
