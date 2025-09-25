import React from "react";
import { useParams } from "react-router";
import { getMovieDetailById } from "../api/upcomingApi";


const MovieInfo = () => {

    const [film , setFilm] =React.useState({})


    const {id} = useParams()

    React.useEffect(() => {
        getMovieDetailById(id).then(movie => {
            console.log(movie);
            setFilm(movie)
            
        } )
    },[])

  return (
    <div className="flex gap-[86px] pt-[195px] px-[50px]">
      <div>
        <img className="w-[314px] " src="https://m.media-amazon.com/images/S/pv-target-images/6d416c486e17ae7ab4856f95cbd468616659f144dc7a744b1c1cb585e9e6343b.jpg" alt="" />
      </div>
      <div>
        <h4>NEW EPISODES</h4>
        <h2>{film.title}</h2>
        <div>
          <button>Movie</button>
          <span>HD</span>
          <p>Action, Drama, Adventure, Science fiction</p>
          <span>130 min</span>
          <span>2023</span>
        </div>
        <div className="share">
          <div>
            <span>Share</span>
          </div>
          <div>
            <p>Rate The Show </p>
            <p>7.0</p>
          </div>
          <div>
            <button>PLAY NOW</button>
          </div>

        </div>
        <p>Ryan Reynolds as Guy / Blue Shirt Guy, a bank teller and non-player character (NPC) in Free City who is initially unaware that he is a video game character.</p>
      </div>
    </div>
  );
};

export default MovieInfo;
