import { createContext } from "react";
import {useState, useEffect} from "react";

export const WatchListContext = createContext();

export const WatchListProvider = ({children}) => {
    const [watchList, setWatchList] = useState([]);
    const [genreList, setgenreList] = useState([]);

    useEffect(()=>{
        let url=`https://api.themoviedb.org/3/genre/movie/list?api_key=e1f0ae34dfce1ed61afd65e57e9c4bdb`;
    
        fetch(url)
        .then((res) => res.json())
        .then((data) =>{
          console.log(data);
          setgenreList(data.genres || []);
        })
       
      },[])

    const toggleWatchList = (movie) =>{
        const index = watchList.findIndex((m)=> m.id === movie.id);
        if(index === -1){
            setWatchList([...watchList, movie]);
        }
        else{
            setWatchList([...watchList.slice(0,index), ...watchList.slice(index+1)]);
        }
    }

    return(
        <WatchListContext.Provider value={{watchList, toggleWatchList, genreList}}>
            {children}
        </WatchListContext.Provider>

    );
}