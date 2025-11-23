import { FaDownload, FaMusic, FaPlay, FaSave } from "react-icons/fa"
import MainLayout from "../components/MainLayout"
import { FourSquare, ThreeDot } from "react-loading-indicators"
import { useSongData, type Song } from "../context/SongContext"
import { useUserData } from "../context/UserContext"
import { useEffect, useState } from "react"

const PlayList = () => {
    const { allSongs, setIsPlaying, setSelectedSong, loading, playerLoading } = useSongData();

  const { user, saveSong } = useUserData();

  const [myPlayList, setMyPlayList] = useState<Song[]>([]);

  useEffect(() => {
    if (allSongs && user?.playList) {
      const filteredSongs = allSongs.filter((song) =>
        user.playList.includes(song.id.toString())
      );
      setMyPlayList(filteredSongs);
    }
  }, [allSongs, user]);
  return (
    <div>
        <MainLayout>
            {
                loading ? <div className="flex w-full h-[90%] justify-center items-center"><FourSquare color="#32cd32" size="medium" text="" textColor="" /></div> :
                <div className="p-6 w-full flex flex-col gap-6">
      <div className="flex gap-6 items-center">
        <img
          src='http://localhost:5173/pexels-daniel-reche-718241-3721941.jpg'
          alt="Playlist Thumbnail"
          className="w-56 h-56 rounded-2xl shadow-lg object-cover"
        />

        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold">{user?.name}'s PlayList</h1>
          <p className="text-gray-400 text-lg">Lorem ipsum dolor sit amet......</p>
          <p className="text-gray-500 text-sm flex flex-row gap-2 items-center">{myPlayList.length} <FaMusic/></p>
        </div>
      </div>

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
                (myPlayList.length > 0) ?
                <tbody>
              {myPlayList.map((song, index) => (
                <tr
                  key={song.id}
                  className="border-b border-gray-700 hover:bg-gray-800 transition"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-semibold">{song.title}</td>
                  <td className="p-3 text-gray-400">{song.description}</td>
                  <td className="p-3 flex gap-4 items-center">
                    {playerLoading ? <ThreeDot color="#32cd32" size="small" text="" textColor="" /> : <FaPlay onClick={()=>{setSelectedSong(song.id) ,setIsPlaying(true)}} className="cursor-pointer hover:scale-110 transition text-green-600" />}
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
  )
}

export default PlayList