 const express =require('express');
const { getproduct, newproduct, getproductid, deleteproduct, updateproduct, getproducts } = require('../productcontroller/productcontrollers');
 const router= express.Router();

router.route('/products').get(getproduct);
router.route('/products/new').post(newproduct);
router.route('/products/:id').get(getproductid)
router.route('/products/:id').delete(deleteproduct);
router.route('/producys/:id').put(updateproduct)

module.exports =router;