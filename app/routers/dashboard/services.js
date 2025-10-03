const router = require('express').Router();
const ctrl = require('../../controllers/dashboard/services');

// EJS page
router.get('/view', ctrl.renderList);

// JSON API
router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);

// Form-friendly CRUD
router.post('/create', ctrl.create);
router.post('/update', ctrl.update);
router.post('/delete', ctrl.remove);
router.post('/bulk-delete', ctrl.bulkRemove);
router.post('/bulk-active', ctrl.bulkActive);

module.exports = router;

