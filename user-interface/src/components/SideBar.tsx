import { useEffect, useState } from "react";
import { FaHome, FaSearch, FaSpotify, FaBars, FaBook, FaPlus, FaArrowRight, FaMusic } from "react-icons/fa";
import { FaRightLong, FaX } from "react-icons/fa6";
import PlayListCard from "./PlayListCard";
import { Link } from "react-router-dom";
import { useSongData, type Song } from "../context/SongContext";
import { useUserData } from "../context/UserContext";

const SideBar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { allSongs, setIsPlaying, setSelectedSong, loading, playerLoading } = useSongData();
  
    const { isAuth, user, saveSong } = useUserData();
  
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
    <>
    <div className="w-full lg:w-[19%] bg-gray-900">
      <div className="flex flex-row justify-between p-4">
        <div className="flex items-center gap-2 text-green-500 font-bold text-xl">
          <FaSpotify /> Spotify
        </div>
        <button onClick={()=>setOpen(!open)} className="text-green-500 lg:hidden">{open? <FaX/> : <FaBars/>}</button>
      </div>
      <nav className={`w-[300px] lg:w-full flex flex-col h-full ${open ? "bg-gray-700 absolute lg:relative" : "bg-transparent hidden lg:flex lg:relative"}`}>
        <div className="flex flex-row justify-between bg-neutral-900 m-2 rounded-xl p-1">
          <Link to="/" className="flex flex-row p-2 text-white gap-1.5 items-center"><FaHome className="text-green-500"/> Home</Link>
          <button className="flex flex-row p-2 text-white gap-1.5 items-center"><FaSearch className="text-green-500"/> Search</button>
        </div>
        <div className="flex flex-col gap-4 bg-neutral-900 m-2 rounded-xl p-1">
          <div className="flex flex-row justify-between bg-neutral-900 m-2 rounded-xl p-1">
          <div className="flex flex-row p-2 text-white gap-1.5 items-center"><FaBook className="text-green-500"/> My Library</div>
          <div className="flex flex-row p-2 text-white gap-1.5 items-center"><button><FaArrowRight/></button><button><FaPlus/></button></div>
        </div>
        <PlayListCard/>
        <div className="p-4 m-2 bg-[#121212] rounded font-semibold flex flex-col items-start gap-2 pl-4 mt-4">
          {/*<h1 className="text-white">Let's findsome podcasts to follow</h1>
          <p className="font-light text-white">we'll keep you update on new episodes</p>*/}
          {
            isAuth && user ?
             (
              myPlayList.length > 0 ?
             myPlayList.map((song)=>(
              <div className="flex flex-row max-w-[300px] gap-2 items-center border-l-2 border-b-2 hover:bg-green-950 border-green-700 px-4 py-2 rounded-xl">
            <div className="bg-green-500 p-2 rounded-lg"><FaMusic className="text-white text-xl"/></div>
            <span className="flex flex-col justify-center">
              <p className="text-[13px] text-white">{song.title}</p>
              <p className="text-[10px] text-white">{song.description.slice(0,14)}....</p>
            </span>
          </div>
             ))
            : <p>No saved songs.</p>
             )
            : <p>Login to view playlist.</p>
          }
          
          <Link to='/playlist' className="flex flex-row gap-2 items-center justify-center pl-4 px-2 py-1.5 text-[15px] text-white bg-green-600 rounded-full hover:bg-green-500 cursor-pointer mt-4">
            My Playlist <span className="px-3 py-1 rounded-xl bg-white"><FaRightLong className="text-green-600"/></span>
          </Link>
        </div>
        </div>
      </nav>
    </div>
    </>
  );
};

export default SideBar;
