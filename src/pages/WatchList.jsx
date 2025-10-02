import React from 'react'
import GenreList from '../components/GenreList'

import MoviesCard from '../components/MoviesCard';
import { WatchListContext } from '../context/WatchListContext';
import { useContext } from 'react';
import {useState} from 'react';

const WatchList = () => {
      const {watchList, genreList }= useContext(WatchListContext);

      const [search,setsearch]=useState("");
      const [selectedGenre, setselectedGenre]=useState("");

      const filteredMovies = watchList.filter((movie) =>{
        return movie.title.toLowerCase().includes(search.toLowerCase())
      }).filter((movie) =>{
        return !selectedGenre || movie.genre_ids.includes(Number(selectedGenre))
      })

    
  return (
    <div className='p-2 pt-16'>
       <input className="p-2 bg-gray-900 text-white bg-opacity-60 w-3/4 md:w-1/2 border border-blue-950 rounded fixed backdrop-blur-md top-16 left-1/2 transform -translate-x-1/2 z-10" placeholder='Search WatchLists ......' onChange={(e)=>{
        setsearch(e.target.value);
       }}/>
       <div className='mt-16 flex justify-center'>
        <GenreList genreList={genreList} setselectedGenre={setselectedGenre}/>
       </div>
       
        <div className="movies-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {filteredMovies.map(movie =>{
          return(
            <MoviesCard key={movie.id} movie={movie}/>
          );
        })}
       </div>
    </div>
  )
}

export default WatchList