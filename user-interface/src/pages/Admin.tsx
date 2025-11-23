import React, { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { FaDeleteLeft, FaLeftLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useUserData } from "../context/UserContext";
import { useSongData, type Song } from "../context/SongContext";
import toast from "react-hot-toast";
import axios from "axios";
import { FaEye, FaImage } from "react-icons/fa";
import { ThreeDot } from "react-loading-indicators";

const Admin = () => {
    const navigate = useNavigate();
  const { user, isAuth } = useUserData();
  const server = import.meta.env.VITE_ADMIN_SERVER;

  const { albums, allSongs, fatchSongs, fatchAlbums } = useSongData();
  const [title, setTitle] = useState<string>("");
  const [titleSong, setTitleSong] = useState<string>("");
  const [descriptionSong, setDescriptionSong] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [album, setAlbum] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [btnLoading, setBtnLoading] = useState<boolean>(false);
  const [showUpload, setShowUpload] = useState<boolean>(false);


  useEffect(() => {
    if (!user || !isAuth || (user.role !== "admin")) {
      navigate("/");
    }
  }, [user, navigate]);


  const fileChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if(!file || !title || !description){
        toast.error("Please upload a file and fill all the fields");
        return;
    }
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    setLoading(true);

     try {
        console.log(localStorage.getItem("token"))
      const { data } = await axios.post(`${server}/api/v1/albums/create`,formData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      console.log(data);

      toast.success(data.message);
      fatchAlbums();
      setLoading(false);
      setTitle("");
      setDescription("");
      setFile(null);
    } catch (error: any) {
        console.log(error);
      toast.error(error.response?.data?.message || "An error occured");
      setLoading(false);
    }
  }



  const handleSubmitSong = async (e: FormEvent) => {
    e.preventDefault();
    if(!file || !titleSong || !descriptionSong || !album || (album === "")){
        toast.error("Please upload a file and fill all the fields");
        return;
    }
    const formData = new FormData();
    formData.append("title", titleSong);
    formData.append("description", descriptionSong);
    formData.append("file", file);
    formData.append("album", album);

    setBtnLoading(true);

     try {
        console.log(localStorage.getItem("token"))
      const { data } = await axios.post(`${server}/api/v1/songs/upload`,formData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      console.log(data);

      toast.success(data.message);
      fatchAlbums();
      setBtnLoading(false);
      setTitleSong("");
      setDescriptionSong("");
      setFile(null);
    } catch (error: any) {
        console.log(error);
      toast.error(error.response?.data?.message || "An error occured");
      setBtnLoading(false);
    }
  }

  const deleteSong = async (id: string) => {
    if (confirm("Are you sure you want to delete this song?")) {
      setBtnLoading(true);
      try {
        const { data } = await axios.delete(`${server}/api/v1/songs/delete/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        toast.success(data.message);
        fatchSongs();
        setBtnLoading(false);
      } catch (error: any) {
        toast.error(error.response?.data?.message || "An error occured");
        setBtnLoading(false);
      }
    }
  };

  const deleteAlbum = async (id: string) => {
    if (confirm("Are you sure you want to delete this album?")) {
      setBtnLoading(true);
      try {
        const { data } = await axios.delete(`${server}/api/v1/albums/delete/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        toast.success(data.message);
        fatchSongs();
        fatchAlbums();
        setBtnLoading(false);
      } catch (error: any) {
        toast.error(error.response?.data?.message || "An error occured");
        setBtnLoading(false);
      }
    }
  };

  const addThumbnailHandler = async (id: string) => {
    if (!file) {
      toast.error("Upload file first.") 
      return};

    const formData = new FormData();
    formData.append("file", file);

    setBtnLoading(true);

    try {
      const { data } = await axios.post(
        `${server}/api/v1/songs/thumbnail/${id}`,
        formData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      toast.success(data.message);
      fatchSongs();
      setBtnLoading(false);
      setFile(null);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "An error occured");
      setBtnLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col p-10">
      <Link
        to="/"
        className="bg-green-600 hover:bg-green-700 rounded-full max-w-[155px] text-center px-4 py-2 text-sm mb-6 flex flex-row items-center gap-2"
      >
        <span className="bg-white rounded-full p-1">
            <FaLeftLong className="text-green-600"/>
        </span>
        Go Back Home
      </Link>

      <div className="flex flex-row gap-2 justify-around items-center bg-gray-800 border-x-2 border-green-600 p-4 rounded-lg flex-wrap">
        <div className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-lg border-green-600 border-y-2">
        <h1 className="text-2xl font-bold mb-5 text-center">Add Album</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Title"
            className="bg-gray-700 px-3 py-2 rounded-md outline-none focus:ring-2 ring-blue-500"
            value={title}
            name="title"
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="bg-gray-700 px-3 py-2 rounded-md outline-none resize-none focus:ring-2 ring-blue-500"
            rows={4}
            value={description}
            name="description"
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="w-full">
            <label className="block mb-2">Upload Cover Image:</label>
            <input
            type="file"
            name="file"
            className="bg-gray-700 px-3 py-2 rounded-md w-full"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 py-2 rounded-md font-medium"
          >
            {loading ? "Creating..." : "Submit"}
          </button>
        </form>
      </div>


      <div className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-lg border-green-600 border-y-2">
        <h1 className="text-2xl font-bold mb-5 text-center">Add Song</h1>

        <form onSubmit={handleSubmitSong} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Title"
            className="bg-gray-700 px-3 py-2 rounded-md outline-none focus:ring-2 ring-blue-500"
            value={titleSong}
            onChange={(e) => setTitleSong(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="bg-gray-700 px-3 py-2 rounded-md outline-none resize-none focus:ring-2 ring-blue-500"
            rows={4}
            value={descriptionSong}
            onChange={(e) => setDescriptionSong(e.target.value)}
          />

          <select
          className="auth-input"
          value={album}
          onChange={(e) => setAlbum(e.target.value)}
          required
        >
          <option className="bg-gray-900" value="">Choose Album</option>
          {albums?.map((e: any, i: number) => {
            return (
              <option className="bg-gray-900" value={e.id} key={i}>
                {e.title}
              </option>
            );
          })}
        </select>

          <div className="w-full">
            <label className="block mb-2">Upload Song:</label>
            <input
            type="file"
            name="file"
            className="bg-gray-700 px-3 py-2 rounded-md w-full"
            onChange={fileChangeHandler}
          />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 py-2 rounded-md font-medium"
          >
            {btnLoading ? "Uploading..." : "Submit"}
          </button>
        </form>
      </div>
      </div>

      <div className="flex flex-col gap-5 items-center justify-center w-full m-10">
        <h1 className="text-2xl text-white">Added albums.</h1>
        <div className="flex flex-row gap-3 items-center justify-between">
          {
            albums.map((album:any)=>{
              return(
                <div className="max-w-[200px] p-2 px-3 rounded hover:bg-[#ffffff26] border-t-2 border-b-2 border-green-500 bg-gray-950">
                  <img src={album.thumbnail || ""} className="w-[130px] h-[70px]" alt="https://pin.it/32CZcTrWU" />
                  <div className="flex flex-col gap-2 items-center">
                    <h2 className="text-white text-[14px]">{album.title}</h2>
                    <p className="text-white text-[10px]">{album.description}</p>
                    <span className="flex flex-row gap-2 items-center justify-center">
                      <Link to={`/album/${album.id}`}><FaEye/></Link>
                      <button onClick={()=>deleteAlbum(album.id)} className="text-red-600 cursor-pointer"><FaDeleteLeft/></button>
                    </span>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>


      <div className="flex flex-col gap-5 items-center justify-center">
        <h1 className="text-2xl text-white">Added Songs.</h1>
        <div className="flex flex-row gap-3 items-center justify-center">
          {
            allSongs.map((song,i)=>{
              return(
                <div key={i} className="max-w-[200px] p-2 px-3 rounded hover:bg-[#ffffff26] border-t-2 border-b-2 border-green-500 bg-gray-950">
                  <img src={song.thumbnail || "https://i.ibb.co/nLcSrBy/purple-yeti-cartoon-sitting-chair.jpg"} className="w-[130px] h-[70px]" alt="Hiiii" />
                  <div className="flex flex-col gap-2 items-center">
                    <h2 className="text-white text-[14px]">{song.title}</h2>
                    <p className="text-white text-[10px]">{song.description}</p>
                    <span className="flex flex-row gap-2 items-center justify-center">
                      <button onClick={()=>setShowUpload(!showUpload)}>{btnLoading? <ThreeDot color="#32cd32" size="small" text="" textColor="" /> : <FaImage/>}</button>
                      <button onClick={()=>deleteSong(song.id)} className="text-red-600 cursor-pointer"><FaDeleteLeft/></button>
                    </span>
                    <input
                      type="file"
            name="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className={`bg-gray-700 px-3 max-w-[100px] py-2 rounded-md ${showUpload ? "block" : "hidden"}`}/>
                      <button
            type="submit"
            onClick={()=> addThumbnailHandler(song.id)}
            className="bg-blue-600 hover:bg-blue-700 py-2 px-3 rounded-md font-medium"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  );
};

export default Admin;
