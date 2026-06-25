import { useEffect, useState } from "react"
import Temple from "../../assets/temple.png"

export const NewsList = () => {
  const [newsList,setNewsList] = useState([])
  const [query,setQuery] = useState("fifa")

  const fetchNews = async()=> {
    const response = await fetch(`https://newsapi.org/v2/everything?q=${query}&from=2026-05-24&sortBy=publishedAt&apiKey=615ca18cba26459bb1fb2c5f6bf73784`)

    let finalresponse = await response.json()
    setNewsList(finalresponse)
    
  }

  useEffect(()=>{
  fetchNews()
  },[])


  return (
    <div className=" py-10 px-20">
    
<h1 className="font-semibold">Search Any News</h1>
    <input className="border-gray-400 border-2 " type="text"  value={query} onChange={(e)=>setQuery(e.target.value)}/>
      <button onClick={fetchNews} className="ml-2 bg-blue-400 py-2 px-4  rounded-sm text-white font-semibold">Search</button>
      <div className="grid grid-cols-3 gap-6">
      {newsList?.articles?.map((item,index)=> (
        <div key={index} className="border border-[#EDEDED] shadow-md p-4">
          <img src={item.urlToImage || Temple } alt="" />
          <h1 className="font-semibold text-2xl">{item.title}</h1>
          <p className="opacity-40">{item.description}</p>
        </div>
      ))}
      </div>
    </div>
  )
}
