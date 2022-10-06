const router = require('express').Router();
const ctrl = require('../../controllers/auth')

router.get('/signin', ctrl.getSignInPage)
router.get('/signup', ctrl.getSignUpPage)

module.exports = router;