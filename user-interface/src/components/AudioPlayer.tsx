import { FaPlay, FaStepForward, FaStepBackward, FaPause } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { useSongData } from "../context/SongContext";
import { BiMusic, BiVolumeFull, BiVolumeMute } from "react-icons/bi";
import { ThreeDot } from "react-loading-indicators";

const AudioPlayer: React.FC = () => {
  const { song, isPlaying, setIsPlaying, prevSong, nextSong } = useSongData();

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [volume, setVolume] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(1);

  useEffect(()=>{
    const audio = audioRef.current;

    if(!audio) return;
    const handleLoadedMetaData = ()=>{
      setDuration(audio.duration || 0);
    };

    const handleTimeUpdate = ()=>{
      setProgress(audio.currentTime || 0);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetaData);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    return()=>{
      audio.removeEventListener('loadedmetadata', handleLoadedMetaData);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    }
  }, [song]);

  const handlePlayPause = ()=>{
    if(audioRef.current){
      if(isPlaying){
        audioRef.current.pause()
      }else{
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying);
    }
  };

  const volumeChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
    const newVolume = parseFloat(e.target.value)/100;
    setVolume(newVolume);
    if(audioRef.current){
      audioRef.current.volume = newVolume
    }
  }

   const durationChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
    const newTime = (parseFloat(e.target.value)/100)* duration;
    if(audioRef.current){
      audioRef.current.currentTime = newTime;
    }
    setProgress(newTime);
   }

//  useEffect(()=>{
//    fetchSingleSong();
// },[selectedSong]);
//  console.log("Audio Player", song);


  return (
    <div className="h-[10%] bg-neutral-900 border-t border-neutral-800 flex items-center justify-around px-6">
      { song ?
      (<div className="flex flex-row gap-3 items-center">
        {song.thumbnail ? <img src={song.thumbnail} className="w-10" alt="" /> : <BiMusic className="text-green-600 font-bold text-3xl border-2 rounded"/>}
        <div className="hidden sm:flex flex-col justify-center">
        <p className="text-sm font-semibold text-green-600">{song.title}</p>
        <p className="text-xs text-neutral-400">{song.description}</p>
      </div>
      </div>): <ThreeDot color="#32cd32" size="small" text="" textColor="" />}

      {/*<div className="flex items-center gap-4">
        <FaStepBackward className="text-lg cursor-pointer hover:text-green-400" />
        <button className="p-2 bg-green-500 rounded-full hover:bg-green-400 transition">
          <FaPlay className="text-black" />
        </button>
        <FaStepForward className="text-lg cursor-pointer hover:text-green-400" />
      </div>*/}
      <div>
        {
          song?.audio ? (
            <audio ref={audioRef} src={song.audio} autoPlay={isPlaying} />
          ) : <ThreeDot color="#32cd32" size="medium" text="" textColor="" />
        }


        {
          song?.audio && (
            <div className="w-full items-center flex gap-4 font-thin text-green-600">
          

          <div className="flex items-center gap-4">
        <FaStepBackward onClick={prevSong} className="text-lg cursor-pointer hover:text-green-400" />
        <button onClick={handlePlayPause} className="p-2 bg-green-500 rounded-full hover:bg-green-400 transition">
          {
            isPlaying ? <FaPause className="text-black" /> : <FaPlay className="text-black" />
          }
        </button>
        <FaStepForward onClick={nextSong} className="text-lg cursor-pointer hover:text-green-400" />
      </div>

      <input
            type="range"
            min="0"
            max="100"
            value={(progress / duration) * 100 || 0}
            onChange={durationChange}
            className="progress-bar w-[120px] md:w-[300px]  accent-green-600"
          />


<div className="flex flex-row gap-2 border-2 border-green-600 px-2 py-1 rounded">
  <BiVolumeMute/>
  <input
            type="range"
            min="0"
            max="100"
            step={"0.01"}
            value={volume*100}
            onChange={volumeChange}
            className="progress-bar w-[70px] md:w-[200px]  accent-green-600"
          />
          <BiVolumeFull/>
</div>
        </div>
          )
        }


      </div>

    </div>
  );
};

export default AudioPlayer;
