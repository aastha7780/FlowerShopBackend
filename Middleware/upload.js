const multer =  require('multer')
const { CloudinaryStorage} = require('multer-storage-cloudinary')
const cloudinary = require('../Config/cloudnary')
const { model} = require('mongoose')


const storage = new CloudinaryStorage ({
    cloudinary:cloudinary,
    params:{
        folder:"products",
        allowed_format:['jpg','png','jpeg','pdf']
    }
})

const  upload = multer({storage})

module.exports = upload