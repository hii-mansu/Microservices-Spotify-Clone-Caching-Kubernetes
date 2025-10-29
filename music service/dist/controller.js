import { sql } from './DB.js';
const getAllAlbums = async (req, res) => {
    try {
        let albums;
        albums = await sql `SELECT * FROM albums`;
        if (albums.length == 0) {
            return res.status(400).json({ success: false, message: "No album found." });
        }
        return res.status(200).json({ success: true, message: "All albums found.", albums });
    }
    catch (error) {
        return res.status(404).json({ success: false, message: "Error is song service in get albums." });
    }
    ;
};
const getSongs = async (req, res) => {
    try {
        let songs;
        songs = await sql `SELECT * FROM musics`;
        if (songs.length == 0) {
            return res.status(400).json({ success: false, message: "No song found." });
        }
        return res.status(200).json({ success: true, message: "All songs found.", songs });
    }
    catch (error) {
        return res.status(404).json({ success: false, message: "Error is song service in get songs." });
    }
    ;
};
const getAlbumSongs = async (req, res) => {
    try {
        let album, songs;
        album = await sql `SELECT * FROM albums WHERE id = ${req.params.id}`;
        if (album.length == 0) {
            return res.status(400).json({ success: false, message: "No album found with this id." });
        }
        ;
        songs = await sql `SELECT * FROM musics WHERE album_id = ${req.params.id}`;
        if (songs.length == 0) {
            return res.status(200).json({ success: true, message: "No song found is this album." });
        }
        ;
        return res.status(200).json({ success: true, message: "All songs found.", album: album[0], songs });
    }
    catch (error) {
        return res.status(404).json({ success: false, message: "Error is song service in get songs." });
    }
    ;
};
const getSong = async (req, res) => {
    try {
        let song;
        song = await sql `SELECT * FROM musics WHERE id = ${req.params.id}`;
        if (song.length == 0) {
            return res.status(400).json({ success: false, message: "No song found." });
        }
        return res.status(200).json({ success: true, message: "Song found.", song: song[0] });
    }
    catch (error) {
        return res.status(404).json({ success: false, message: "Error is song service in get song.", error });
    }
    ;
};
export { getAllAlbums, getSongs, getAlbumSongs, getSong };
//# sourceMappingURL=controller.js.map