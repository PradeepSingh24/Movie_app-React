import React from 'react'
import {Link} from "react-router-dom";
import { WatchListContext } from '../context/WatchListContext';
import { useContext } from 'react';


const Navbar = () => {
  const {watchList}=useContext(WatchListContext);
  return (
    <div className='bg-black text-white flex justify-between w-full p-3 font-bold fixed top-0 text-xl z-10'>
    <Link to="/">MovieApp</Link>
    <Link to="/watchList">WatchList({watchList.length})</Link>
    </div>
  )
}

export default Navbar