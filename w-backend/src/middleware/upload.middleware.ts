import multer from 'multer';
import path from 'path';
import { Request } from 'express';

/**
 * ====================================================================
 * Multer Middleware for Handling Image File Uploads
 * ====================================================================
 */

// 1. Configure storage options for Multer
const storage = multer.diskStorage({
  /**
   * Defines the destination folder for uploaded files.
   */
  destination: (req: Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
    cb(null, 'uploads/');
  },

  /**
   * Defines the filename for each uploaded file to ensure uniqueness.
   */
  filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix);
  },
});

// 2. Define a file filter to only accept image files
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  // Use a regular expression to check if the mimetype starts with 'image/'
  if (file.mimetype.startsWith('image/')) {
    // Accept the file
    cb(null, true);
  } else {
    // --- FIX IS HERE ---
    // Reject the file and pass an error. When passing an Error object,
    // the second argument should be omitted.
    cb(new Error('Not an image! Please upload only images.'));
  }
};


// 3. Create the Multer instance with the defined storage and filter
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5, // Limit file size to 5MB
  },
});

export default upload;