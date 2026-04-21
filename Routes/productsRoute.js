const express = require('express')

const router = express.Router()
const upload = require('../Middleware/upload')


const productController = require('../Controllers/productController')


router.post('/add',upload.single('image'),productController.addProduct)

router.put('/update/:id',upload.single('image'),productController.updateProduct)
router.get('/get-all',productController.getproduct)
router.get('/get/:id',productController.getSingleproduct)
router.delete('/delete/:id',productController.deletProduct)

module.exports = router