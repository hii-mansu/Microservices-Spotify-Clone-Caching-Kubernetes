import { response } from 'express';
import getBuffer from './dataUri.js';
import cloudinary from 'cloudinary';
import { sql } from './DB.js';
import { redisClint } from './index.js';
;
const addAlbum = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(403).json({ success: false, message: "Not authenticated as admin." });
        }
        ;
        const { title, description } = req.body;
        const file = req.file;
        if (!file) {
            return res.status(400).json({ success: false, message: "File is required." });
        }
        const fileBuffer = getBuffer(file);
        if (!fileBuffer || !fileBuffer.content) {
            return res.status(500).json({ success: false, message: "Faild to generate file buffer." });
        }
        const cloud = await cloudinary.v2.uploader.upload(fileBuffer.content, {
            folder: "albums",
        });
        const result = await sql `
    INSERT INTO albums (title, description, thumbnail) VALUES(${title}, ${description}, ${cloud.secure_url} )RETURNING *
    `;
        if (redisClint.isReady) {
            await redisClint.del("albums");
            console.log("Cache cleared.");
        }
        ;
        return res.status(200).json({ success: true, message: "File album created", album: result[0] });
    }
    catch (error) {
        return res.status(403).json({ success: false, message: "Error in admin service in cotroller at add adlbum." });
    }
    ;
};
const addSong = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(401).json({ success: false, message: "Not authenticated as admin." });
        }
        const { title, description, album } = req.body;
        const isAlbum = await sql `SELECT * FROM albums WHERE id = ${album}`;
        if (isAlbum.length === 0) {
            return res.status(404).json({ success: false, message: "Album not found." });
        }
        const file = req.file;
        if (!file) {
            return res.status(402).json({ success: false, message: "File is required." });
        }
        const fileBuffer = getBuffer(file);
        if (!fileBuffer || !fileBuffer.content) {
            return res.status(500).json({ success: false, message: "Faild to generate file buffer , addsong." });
        }
        ;
        const cloud = await cloudinary.v2.uploader.upload(fileBuffer.content, {
            folder: "songs",
            resource_type: "video",
        });
        const result = await sql `
        INSERT INTO musics (title, description, audio, album_id ) VALUES(${title}, ${description}, ${cloud.secure_url}, ${album})`;
        if (redisClint.isReady) {
            await redisClint.del("songs");
            console.log("Cache cleared.");
        }
        ;
        return res.status(200).json({ success: true, message: "Song uploaded." });
    }
    catch (error) {
        return res.status(403).json({ success: false, message: "Error in admin service in cotroller at add song.", error });
    }
};
const uploadThumbnail = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(401).json({ success: false, message: "Not authenticated as admin." });
        }
        ;
        const isSong = await sql `SELECT * FROM musics WHERE id = ${req.params.id}`;
        if (isSong.length === 0) {
            return res.status(404).json({ success: false, message: "Song not found." });
        }
        ;
        const file = req.file;
        if (!file) {
            return res.status(402).json({ success: false, message: "File is required." });
        }
        const fileBuffer = getBuffer(file);
        if (!fileBuffer || !fileBuffer.content) {
            return res.status(500).json({ success: false, message: "Faild to generate file buffer , add thumbnail." });
        }
        ;
        const cloud = await cloudinary.v2.uploader.upload(fileBuffer.content, {
            folder: "thumbnails",
        });
        if (redisClint.isReady) {
            await redisClint.del("songs");
            console.log("Cache cleared.");
        }
        ;
        const result = await sql `UPDATE musics SET thumbnail = ${cloud.secure_url} WHERE id = ${req.params.id} RETURNING *`;
        return res.status(200).json({ success: true, message: "Thumbnail updated.", song: result[0] });
    }
    catch (error) {
        return res.status(403).json({ success: false, message: "Error in admin service in cotroller at update thumbnail.", error });
    }
    ;
};
const deleteAlbum = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(401).json({ success: false, message: "Not authenticated as admin." });
        }
        ;
        const isAlbum = await sql `SELECT * FROM albums WHERE id = ${req.params.id}`;
        if (isAlbum.length === 0) {
            return res.status(404).json({ success: false, message: "Album not found." });
        }
        await sql `DELETE FROM musics WHERE album_id = ${req.params.id}`;
        await sql `DELETE FROM albums WHERE id = ${req.params.id}`;
        if (redisClint.isReady) {
            await redisClint.del("albums");
            console.log("Cache cleared.");
        }
        ;
        return res.status(200).json({ success: true, message: "Album deleted" });
    }
    catch (error) {
        return res.status(403).json({ success: false, message: "Error in admin service in cotroller at delete album.", error });
    }
    ;
};
const deleteSong = async (req, res) => {
    try {
        if (req.user?.role !== "admin") {
            return res.status(401).json({ success: false, message: "Not authenticated as admin." });
        }
        ;
        const isSong = await sql `SELECT * FROM musics WHERE id = ${req.params.id}`;
        if (isSong.length === 0) {
            return res.status(404).json({ success: false, message: "Song not found." });
        }
        await sql `DELETE FROM musics WHERE id = ${req.params.id}`;
        if (redisClint.isReady) {
            await redisClint.del("songs");
            console.log("Cache cleared.");
        }
        ;
        return res.status(200).json({ success: true, message: "Song deleted" });
    }
    catch (error) {
        return res.status(403).json({ success: false, message: "Error in admin service in cotroller at delete song.", error });
    }
    ;
};
export { addAlbum, addSong, uploadThumbnail, deleteAlbum, deleteSong };
//# sourceMappingURL=controller.js.map