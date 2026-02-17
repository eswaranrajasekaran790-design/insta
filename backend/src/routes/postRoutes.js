const router = require('express').Router();
const controller = require('../controllers/postController');
const { auth } = require('../middleware/auth');

router.get('/feed', auth, controller.feed);
router.post('/', auth, controller.createPost);

module.exports = router;
