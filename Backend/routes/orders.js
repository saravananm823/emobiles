const express = require('express');
const { create, ordercreate } = require('../productcontroller/ordercontroller');


const router = express.Router();

router.route('/orders').post(ordercreate)

module.exports = router;