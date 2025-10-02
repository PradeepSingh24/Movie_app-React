import React from 'react'
import MoviesCard from '../components/MoviesCard'
import {useState, useEffect} from 'react';


const Home = () => {
  const [movies,setmovies]=useState([]);
  const [page,setpage]=useState(1);
  const [search,setsearch]=useState("");
  useEffect(()=>{
    let url=`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=e1f0ae34dfce1ed61afd65e57e9c4bdb`;
    if(search){
      url=`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=e1f0ae34dfce1ed61afd65e57e9c4bdb`
    }

    fetch(url)
    .then((res) => res.json())
    .then((data) =>{
      console.log(data);
      setmovies(data.results);
    })
   
  },[page,search])
  return (
    <div className='p-2 pt-16'>
      <input className="p-2 bg-gray-900 text-white bg-opacity-60 w-3/4 md:w-1/2 border border-blue-950 rounded fixed backdrop-blur-md top-16 left-1/2 transform -translate-x-1/2 z-10" placeholder='Search Movies ......' onChange={(e)=>setsearch(e.target.value)}/>
      <div className="movies-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {movies.map(movie =>{
          return(
            <MoviesCard key={movie.id} movie={movie}/>
          );
        })}
        
      </div>
      <div className="pagination-container flex justify-between mt-5">
        <button disabled={page===1}
        className='bg-gray-700 text-white p-2 rounded' onClick={()=>{
          setpage(page-1);
        }}>Previous</button>
        <button className='bg-gray-700 text-white p-2 rounded' onClick={()=>{
          setpage(page+1);
        }}>Next</button>
      </div>
    </div>
  )
}

export default Home