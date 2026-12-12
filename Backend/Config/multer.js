import multer from "multer";
const storage = multer.memoryStorage();

// A paper can be uploaded as a single PDF whose size is calculated as the
// combined size of two images (front + back).
export const MAX_IMAGE_SIZE_MB = 10;
export const MAX_PDF_SIZE_MB = MAX_IMAGE_SIZE_MB * 2;
export const MAX_UPLOAD_BYTES = MAX_PDF_SIZE_MB * 1024 * 1024;

const upload = multer({
    storage: storage,
    limits: {
        fileSize: MAX_UPLOAD_BYTES
    }
});
export default upload;
