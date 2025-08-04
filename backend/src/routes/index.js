const router = require('express').Router();

router.get('/', (req, res) => {
    res.send('Hello World') //test
})
router.use('/api', require('./auth'));
router.use('/api', require('./songs'));
router.use('/api', require('./albums'));
router.use('/api', require('./admin'));
router.use('/api', require('./user'));

module.exports = router;