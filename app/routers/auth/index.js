const router = require('express').Router();
const ctrl = require('../../controllers/auth')

router.get('/login', ctrl.getSignInPage)
router.get('/signup', ctrl.getSignUpPage)
router.post('/login', ctrl.postSignIn)
router.delete('/logout', ctrl.deleteSession)

module.exports = router;