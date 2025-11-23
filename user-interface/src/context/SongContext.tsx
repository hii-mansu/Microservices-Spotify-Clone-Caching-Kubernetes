import axios from "axios";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";



export interface Song {
  song: Song | null;
  id: string;
  title: string;
  description: string;
  audio: string;
  thumbnail: string;
  album: string;
}

export interface Album {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
}


interface SongContextType {
  allSongs: Song[];
  song: Song | null;
  isPlaying: boolean;
  setIsPlaying: (value: boolean) => void;
  loading: boolean;
  playerLoading: boolean;
  selectedSong: string | null;
  setSelectedSong: (id: string) => void;
  albums: Album[];
  fetchSingleSong: () => Promise<void>;
  nextSong: () => void;
  prevSong: () => void;
  albumSongs: Song[];
  albumData: Album | null;
  fatchAlbumSongs : (id: string) => Promise<void>;
  fatchSongs: () => Promise<void>;
  fatchAlbums: () => Promise<void>;
  //fetchAlbumsongs: (id: string) => Promise<void>;
}

const SongContext = createContext<SongContextType | undefined>(undefined);
 
interface SongProviderProps {
  children: ReactNode;
}

export const SongProvider: React.FC<SongProviderProps> = ({ children }) => {
  const [allSongs, setAllSongs] = useState<Song[]>([]);
  const [selectedSong, setSelectedSong] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [song, setSong] = useState<Song | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [playerLoading, setPlayerLoading] = useState<boolean>(true);

const SONG_S_URL = import.meta.env.VITE_SONG_SERVER;

  const fatchSongs = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get<Song[]>(`${SONG_S_URL}/api/v1/song/all`);
      setAllSongs(data);
      if (data.length > 0) setSelectedSong(data[0].id.toString());
      setIsPlaying(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);


      const fetchSingleSong = useCallback(async () => {
    if (!selectedSong) return;
    setPlayerLoading(true);
    try {
      const { data } = await axios.get<Song>(
        `${SONG_S_URL}/api/v1/song/${selectedSong}`
      );
      console.log("fetchSingleSong", data);
      setSong(data);
      setPlayerLoading(false);
    } catch (error) {
      console.log(error);
      setPlayerLoading(false);
    }
  }, [selectedSong]);




    const fatchAlbums = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get<Song[]>(`${SONG_S_URL}/api/v1/album/all`);
      setAlbums(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);


  const [albumData, setAlbumData] = useState<Album|null>(null);
  const [albumSongs, setAlbumSongs] = useState<Song[]>([]);
  const fatchAlbumSongs = useCallback( async (id: string)=>{
    setLoading(true);
    try {
      const { data } = await axios.get<{songs:Song[], album:Album}>(`${SONG_S_URL}/api/v1/album/${id}`);
      console.log("fatchAlbumSongs",data);
      setAlbumData(data.album);
      setAlbumSongs(data.songs);
    } catch (error) {
      console.log(error);
    } finally{
      setLoading(false);
    }
  },[])

  const [index, setIndex] = useState<number>(0);

  const nextSong = useCallback(() => {
    if (index === allSongs.length - 1) {
      setIndex(0);
      setSelectedSong(allSongs[0]?.id.toString());
    } else {
      setIndex((prevIndex) => prevIndex + 1);
      setSelectedSong(allSongs[index + 1]?.id.toString());
    }
  }, [index, allSongs]);

  const prevSong = useCallback(() => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
      setSelectedSong(allSongs[index - 1]?.id.toString());
    }
  }, [index, allSongs]);

  



  useEffect(() => {
    fatchSongs();
    fatchAlbums();
  }, []);
    useEffect(()=>{
    fetchSingleSong();
  },[selectedSong]);
  console.log("Audio Player", song);

  return (
    <SongContext.Provider value={{ allSongs, selectedSong, setSelectedSong, isPlaying, setIsPlaying, loading, playerLoading, albums, song, fetchSingleSong, nextSong, prevSong, fatchAlbumSongs, albumData, albumSongs, fatchAlbums, fatchSongs }}>{children}</SongContext.Provider>
  );
};

export const useSongData = (): SongContextType => {
  const context = useContext(SongContext);
  if (!context) {
    throw new Error("useSongData must be used inside an songProvider.");
  }
  return context;
};
