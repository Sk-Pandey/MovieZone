import React, { useState } from "react";
import { movies } from "./data.js";
const Movies = () => {
  const [movieList, setMovieList] = useState(movies);

  const filterByCategory = (cat)=>(
    setMovieList(movies.filter((data)=>(data.category==cat)))
  )  
  return (
    <>
      <div className="flex justify-center gap-8 px-4 mt-4 flex-wrap">
        <button onClick={()=>(setMovieList(movies))} type="button" className="btn btn-outline-primary">
          All
        </button>
        <button onClick={()=>(filterByCategory("Action"))} type="button" className="btn btn-outline-secondary">
          Action
        </button>
        <button onClick={()=>(filterByCategory("Thriller"))} type="button" className="btn btn-outline-success">
          Thriller
        </button>
        <button onClick={()=>(filterByCategory("Animation"))} type="button" className="btn btn-outline-danger">
          Animation
        </button>
        <button onClick={()=>(filterByCategory("Horror"))} type="button" className="btn btn-outline-warning">
          Horror
        </button>
        <button onClick={()=>(filterByCategory("Drama"))} type="button" className="btn btn-outline-info">
          Drama
        </button>
        <button onClick={()=>(filterByCategory("Sci-Fi"))} type="button" className="btn btn-outline-light">
          Sci-Fi
        </button>
      </div>
      <div className="flex justify-around items-center flex-wrap gap-8 p-12 max-w-[1200px] mx-auto">
        {movieList.map((data) => (
          <div
            key={data.id}
            className="max-w-[300px] space-y-2 cursor-pointer transform transition-all hover:scale-105 duration-300 "
          >
            <div className="border-2 border-amber-400 rounded-lg">
              <img
                src={data.backdrop_path}
                alt="Poster"
                style={{ height: "350px" }}
              />
            </div>
            <div className="text-center">
              <h5>{data.title}</h5>
              <h6>{data.release_date}</h6>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;
