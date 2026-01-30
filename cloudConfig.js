const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name :process.env.Cloud_Name,
    api_key :process.env.API_key,
    api_secret :process.env.API_Secret
})

const storage = new CloudinaryStorage({
    cloudinary : cloudinary,
    params:{
        folder:"Wanderlust_DEV",
        allowedFormat : ["jpg","png","jpeg"]
    }
})

module.exports = { cloudinary, storage };