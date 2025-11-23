import { useEffect } from "react";
import { FaDownload, FaMusic, FaPlay, FaSave } from "react-icons/fa";
import MainLayout from "../components/MainLayout";
import { useSongData } from "../context/SongContext";
import { useParams } from "react-router-dom";
import { FourSquare, Riple, ThreeDot } from "react-loading-indicators";
import { useUserData } from "../context/UserContext";


export default function Album() {
    const {albumData, albumSongs, fatchAlbumSongs, loading, setSelectedSong, playerLoading} = useSongData();
    const {isAuth, saveSong} = useUserData(); 
    const params = useParams<{id: string}>();
    useEffect(()=>{
        if(params.id){
        fatchAlbumSongs(params.id);
    }
    },[params.id]);


  return (
    <div>
        <MainLayout>
            {
                loading ? <div className="flex w-full h-[90%] justify-center items-center"><FourSquare color="#32cd32" size="medium" text="" textColor="" /></div> :
                <div className="p-6 w-full flex flex-col gap-6">
      {/* Top Section */}
      <div className="flex gap-6 items-center">
        {/* Thumbnail */}
        <img
          src={albumData?.thumbnail}
          alt="Playlist Thumbnail"
          className="w-56 h-56 rounded-2xl shadow-lg object-cover"
        />

        {/* Info */}
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold">{albumData?.title}</h1>
          <p className="text-gray-400 text-lg">{albumData?.description.slice(0,16)}.....</p>
          <p className="text-gray-500 text-sm flex flex-row gap-2 items-center">{albumSongs.length} <FaMusic/></p>
        </div>
      </div>

      {/* Songs Table */}
      <div className="rounded-2xl shadow-md bg-gray-900 overflow-hidden">
        <div className="p-0 overflow-hidden">
          <table className="w-full table-auto">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-3 text-left">No.</th>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            {
                (albumSongs.length > 0) ?
                <tbody>
              {albumSongs.map((song, index) => (
                <tr
                  key={song.id}
                  className="border-b border-gray-700 hover:bg-gray-800 transition"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-semibold">{song.title}</td>
                  <td className="p-3 text-gray-400">{song.description}</td>
                  <td className="p-3 flex gap-4 items-center">
                    {playerLoading ? <ThreeDot color="#32cd32" size="small" text="" textColor="" /> : <FaPlay onClick={()=>{setSelectedSong(song.id)}} className="cursor-pointer hover:scale-110 transition text-green-600" />}
                    <FaDownload className="cursor-pointer hover:scale-110 transition text-green-600" />
                    <FaSave
                      className={`cursor-pointer hover:scale-110 transition`}
                      onClick={() => saveSong(song.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
                : <tr className="w-full flex justify-center text-center">No song in this playlist ⭕</tr>
            }
          </table>
        </div>
      </div>
    </div>
            }
            
        </MainLayout>
    </div>
  );
}
