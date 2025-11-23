import AlbumCard from "../components/AlbumCard";
import MainLayout from "../components/MainLayout"
import SongCard from "../components/SongCard";
import { useSongData } from "../context/SongContext"

const Home = () => {
  const { albums, allSongs } = useSongData();
  return (
    <div>
      <MainLayout>
        <div className="mb-4">
            <h1 className="my-5 font-bold text-2xl">Featured Albums</h1>
            <div className="flex overflow-auto gap-2">
              {albums?.map((e, i) => {
                return (
                  <AlbumCard
                    key={i}
                    image={e.thumbnail}
                    name={e.title}
                    desc={e.description}
                    id={e.id}
                  />
                );
              })}
            </div>
          </div>

          <div className="mb-4">
            <h1 className="my-5 font-bold text-2xl">Our best hits</h1>
            <div className="flex gap-2 overflow-auto">
              {allSongs?.map((e, i) => {
                return (
                  <SongCard
                    key={i}
                    image={e.thumbnail}
                    name={e.title}
                    desc={e.description}
                    id={e.id}
                  />
                );
              })}
            </div>
          </div>
      </MainLayout>
    </div>
    
  )
}

export default Home