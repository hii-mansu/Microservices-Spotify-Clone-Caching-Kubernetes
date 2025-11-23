import React from "react";
import { FaBookmark, FaDownload, FaPlay } from "react-icons/fa";
import { useSongData } from "../context/SongContext";
import { useUserData } from "../context/UserContext";

interface SongCardProps {
  image: string;
  name: string;
  desc: string;
  id: string;
}

const SongCard: React.FC<SongCardProps> = ({ image, name, desc, id }) => {
    
  const { setSelectedSong, setIsPlaying } = useSongData();
  const {isAuth, saveSong} = useUserData(); 

  const saveToPlayListHanlder = () => {
    saveSong(id);
  };
  return (
    <div className="min-w-[180px] p-2 bg-gray-950 px-3 rounded cursor-pointer hover:bg-[#ffffff26] border-t-2 border-b-2 border-green-500">
      <div className="relative group">
        <img
          src={image ? image : "/pexels-daniel-reche-718241-3721941.jpg"}
          className="mr-1 w-40 rounded"
          alt={name}
        />
        <div className="flex flex-row gap-2 justify-center items-center">
          <button className="absolute bottom-2 right-30 bg-green-500 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"><FaDownload/></button>
          <button className="absolute bottom-2 right-16 bg-green-500 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer" onClick={()=>{
            
            setSelectedSong(id);
            setIsPlaying(true)
          }}>
            <FaPlay/>
          </button>
            <button onClick={saveToPlayListHanlder}
              className="absolute bottom-2 right-2 bg-green-500 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              
            >
              <FaBookmark />
            </button>
        </div>
      </div>
      <p className="font-bold mt-2 mb-1">{name}</p>
      <p className="text-slate-200 text-sm">{desc.slice(0, 20)}...</p>
    </div>
  );
};

export default SongCard;