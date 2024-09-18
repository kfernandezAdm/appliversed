const router = require('express').Router();
const ctrl = require('../../controllers/dashboard');

//router.get('/', ctrl.getDashboardPage);
router.get('/products', ctrl.getProducts);
router.post('/products', ctrl.createProduct);
router.put('/products', ctrl.updateProduct);
router.delete('/products', ctrl.deleteProduct);


module.exports = router;