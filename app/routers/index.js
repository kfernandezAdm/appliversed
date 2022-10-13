const router = require('express').Router();

const homeRouter = require('./home');
const dashboardRouter = require('./dashboard');
const authRouter = require('./auth');
const appointmentsRouter = require('./consultations');

router.use("/", homeRouter);
router.use('/dashboard', dashboardRouter);
router.use('/auth', authRouter);
router.use('/consultations', appointmentsRouter);

module.exports = router;