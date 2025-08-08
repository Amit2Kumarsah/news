import { createContext, useState } from "react";

export const StoreContext = createContext(null);


const StoreContextProvider = (props) =>{
    const [newsData, setNewsData] = useState([]);
    const apikey = 'ffa0afb8451e9cb4e632f2d455bc453a';
    const url = 'https://gnews.io/api/v4/search?q=Apple AND Microsoft&lang=en&country=us&max=10&apikey=' + apikey;
    const fetchData = async () =>{
      try{
        const response =  await axios.get(url);
        setNewsData(response.data.articles);
      }catch(err){
        console.log(err)
      }
    }

    const contextValue = {
        newsData,
        setNewsData,
    };

    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
}

export default StoreContextProvider;