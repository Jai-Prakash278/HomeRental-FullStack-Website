const multer = require('multer');
const path = require('path');

const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/png' || file.mimetype === 'image/jpg' || file.mimetype === 'image/jpeg') {
        cb(null, true);
    } else {
        cb(null, false);
    }
}


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads');   // ✅ directly uploads/
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage, fileFilter });

module.exports = upload;
