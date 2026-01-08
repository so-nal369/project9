import React from "react";
import { useState,useEffect } from "react";
import Card from "./Card";

const News =()=>

{
    const[data,setData]=useState("india")
    const[newsData,setNewsdata]=useState([])
    const API_KEY="d9ca0b1facb74cf6a3f3b5ba55858ce6";
    const myFun=async()=>
    {
        const getData=await fetch(`https://newsapi.org/v2/everything?q=${data}&apiKey=${API_KEY}`)
        const jsonData=await getData.json();
        console.log(jsonData.articles);
        setNewsdata(jsonData.articles);
        setData("");
      

    }
    useEffect(()=>
    {
        myFun()
    },
   [] )
    const handleInput=(e)=>
    {
        setData(e.target.value);
    }
const userInput=(event)=>
{
    setData(event.target.value)
}
    return(
        <>
        <nav>
        <div>
            <h1>Trendy News</h1>
        </div>
        <div>
            <ul>
                <li>ALL NEWS</li>
                <li>TRENDING</li>
            </ul>
        </div>
        </nav>
        <div className="search-news">
            <input type="text" placeholder="search news" value={data} onChange={handleInput}/>
            <button onClick={myFun}>Search</button>
        </div>
      <p className="headline"> Stay updated with latest news</p>
        <div className="header-menu">
            <button onClick={userInput} value="sports"> Sports</button >
              <button onClick={userInput} value="politics"> Politics</button>
                <button onClick={userInput} value="entertainment"> Entertainment</button>
                  <button onClick={userInput}value="health" >Health</button>
                    <button onClick={userInput} value="fitness"> Fitness</button>
        </div>
        <div>
            {

            newsData?
            <Card info={newsData}/>
            :null
}
        </div>

        </>
    )
}
export default News;