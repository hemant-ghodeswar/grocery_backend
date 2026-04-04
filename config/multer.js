import multer from "multer";

// export const upload = multer({
//   storage: multer.diskStorage({}),
// });

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});
export const upload = multer({ storage: storage });
