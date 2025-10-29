import express from 'express';
import { isAuth, uploadFile } from './middleware.js';
import { addAlbum, addSong, deleteAlbum, deleteSong, uploadThumbnail } from './controller.js';
const router = express.Router();
router.post("/albums/create", isAuth, uploadFile, addAlbum);
router.post("/songs/upload", isAuth, uploadFile, addSong);
router.post("/songs/thumbnail/:id", isAuth, uploadFile, uploadThumbnail);
router.delete("/albums/delete/:id", isAuth, deleteAlbum);
router.delete("/songs/delete/:id", isAuth, deleteSong);
export default router;
//# sourceMappingURL=router.js.map