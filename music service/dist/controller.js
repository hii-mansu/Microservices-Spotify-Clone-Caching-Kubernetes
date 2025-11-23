import { sql } from './DB.js';
import { redisClint } from './index.js';
const getRedisAlbums = async (req, res) => {
    try {
        let albums;
        const EXPIRE_IN = 1800;
        if (redisClint.isReady) {
            albums = await redisClint.get("albums");
        }
        ;
        if (albums) {
            console.log("Cached.");
            return res.json(JSON.parse(albums)); //status(200).json({success:true, message:"Redis albums fatched.", albums});
        }
        else {
            console.log("Cache missed.");
            albums = await sql `SELECT * FROM albums`;
            if (redisClint.isReady) {
                await redisClint.set("albums", JSON.stringify(albums), {
                    EX: EXPIRE_IN
                });
            }
            return res.json(albums); //status(200).json({success:true, message:"Redis albums saved and fatched.", albums});
        }
    }
    catch (error) {
        return res.status(400).json({ success: false, message: "Error is song ( albums ) redis cotroller." });
    }
};
const getRedisSongs = async (req, res) => {
    try {
        let songs;
        const EXPIRE_IN = 1800;
        if (redisClint.isReady) {
            songs = await redisClint.get("songs");
        }
        ;
        if (songs) {
            console.log("Cached.");
            return res.json(JSON.parse(songs)); //status(200).{success:true, message:"Redis albums fatched.",});
        }
        else {
            console.log("Cache missed.");
            songs = await sql `SELECT * FROM musics`;
            if (redisClint.isReady) {
                await redisClint.set("songs", JSON.stringify(songs), {
                    EX: EXPIRE_IN
                });
            }
            ;
            return res.json(songs); //.status(200){success:true, message:"Redis albums saved and fatched.", songs});
        }
        ;
    }
    catch (error) {
        return res.status(400).json({ success: false, message: "Error in song redis cotroller." });
    }
    ;
};
const getRedisAlbumSongs = async (req, res) => {
    try {
        const { id } = req.params;
        const CHCHEEXP = 1800;
        let songs, album;
        if (redisClint.isReady) {
            const cacheSongs = await redisClint.get(`albums_songs_${id}`);
            if (cacheSongs) {
                return res.json(JSON.parse(cacheSongs));
            }
        }
        album = await sql `SELECT * FROM albums WHERE id = ${id}`;
        if (album.length == 0) {
            return res.status(400).json({ success: false, message: "No album found with this id." });
        }
        ;
        songs = await sql `SELECT * FROM musics WHERE album_id = ${id}`;
        const response = { album: album[0], songs };
        if (redisClint.isReady) {
            await redisClint.set(`albums_songs_${id}`, JSON.stringify(response), {
                EX: CHCHEEXP,
            });
        }
        ;
        return res.json(response);
    }
    catch (error) {
        return res.status(404).json({ success: false, message: "Error is song service in get album songs." });
    }
};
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
        songs = await sql `SELECT id, title, description FROM musics WHERE album_id = ${req.params.id}`;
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
        return res.json(song[0]);
    }
    catch (error) {
        return res.status(404).json({ success: false, message: "Error is song service in get song.", error });
    }
    ;
};
export { getAllAlbums, getSongs, getAlbumSongs, getSong, getRedisAlbums, getRedisSongs, getRedisAlbumSongs };
//# sourceMappingURL=controller.js.map