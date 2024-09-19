const router = require('express').Router();

const homeRouter = require('./home');
const dashboardRouter = require('./dashboard');
const authRouter = require('./auth');
const appointmentsRouter = require('./consultations');
const offersRouter = require('./offers');

router.use("/", homeRouter);
router.use('/api/dashboard', dashboardRouter);
router.use('/auth', authRouter);
router.use('/consultations', appointmentsRouter);
router.use('/offers', offersRouter);

module.exports = router;