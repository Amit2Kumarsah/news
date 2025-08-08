import React, { useEffect, useState } from 'react'
import Card from '../Card/Card'
import "./MainPage.css"
import axios from 'axios'


function MainPage() {
  const [search, setSearch] = useState("Google");
  const [newsData, setNewsData] = useState([]);
  const apikey = 'ffa0afb8451e9cb4e632f2d455bc453a';
  const searchNews = async (e) =>{
    e.preventDefault();
    try{
      const response = await axios.get(`https://gnews.io/api/v4/search?q=${search}&lang=en&country=us&max=10&apikey=${apikey}`)
      setNewsData(response.data.articles);
      localStorage.setItem("newsData", JSON.stringify(response.data.articles));
      search("");
    }catch(err){
      console.log("Error is : ",err);
    }
  }
  if( newsData.length === 0 && localStorage.getItem("newsData")){
    setNewsData(JSON.parse(localStorage.getItem("newsData")));
  }

  useEffect( () =>{
    newsData.length === 0 && searchNews(new Event('load'));
    setSearch("");
  },[])
  return (
    <div className='mainPage'>
        <div className='searching'>
          <input type="text" name="search" placeholder='search news' value={search} onChange={(e) => setSearch(e.target.value) }/>
          <button onClick={searchNews}>Search</button>
        </div>
        <div className='shownews'>
          {newsData.length > 0 ? newsData.map( (news, index) =>{
            return <Card
                key={index}
                title = {news.title}
                description = {news.description}
                image = {news.image}
                url = {news.url}
                content = {news.content}
            />
          }): <p>No news found</p>}
        </div>
    </div>
  )
}

export default MainPage