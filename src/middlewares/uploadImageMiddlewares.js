import createMulter from "../configs/Multer.js";


const uploadImage = createMulter({
    folder: 'images',
    allowedTypes: ['image/jpeg', 'image/png'],
    FileSize: 10 * 1024 *1024 // 10MB  
}).single('imagem');

export default uploadImage;