import React from 'react'

const GenreList = ({genreList,setselectedGenre}) => {
  return (
    <select className='p-2 bg-gray-900 text-white bg-opacity-60 backdrop-blur-md border rounded' onChange={(e)=>setselectedGenre(e.target.value)}>
      <option value="All genres">All genres</option>
        {genreList.map((genre) =>{
            return (
              <option key={genre} value={genre.id}>{genre.name}</option>
            ); 
        })}
    </select>
  )
}

export default GenreList