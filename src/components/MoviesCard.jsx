import React from 'react'
import { FaHeart,FaRegHeart } from 'react-icons/fa';
import { useContext } from 'react';
import { WatchListContext } from '../context/WatchListContext';

const MoviesCard = ({movie}) => {
  const {toggleWatchList,watchList} = useContext(WatchListContext);

  const inWatchList = watchList.some((m)=> m.id == movie.id);
  
  return (
    <div className='bg-gray-800 p-3 rounded-lg shadow-md text-white relative'>
    <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.title} className='w-full h-80 object-contain rounded-sm'></img>
    <h3 className='text-lg font-bold'>{movie.title}</h3>
    <p className='text-sm'>{movie.release_date}</p>
    <button className='absolute top-2 right-2 text-red-500 text-xl' onClick={() => toggleWatchList(movie)}>
        {inWatchList ? <FaHeart/> : <FaRegHeart/>}
    </button>
    
    </div>
  )
}

export default MoviesCard