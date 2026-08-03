 import axios from "axios"

 

    const token  = localStorage.getItem("token")

   const baseUrl = import.meta.env.VITE_BASE_URL;

   console.log(baseUrl,"url")


 export async function GetRequest (url)  { 
    const response = await axios.get(`${baseUrl}/${url}`, {
          headers : {
            Authorization : `Bearer ${token}`
          }
        })

        return response
 }
 
 export async function PostRequest (url,body)  { 
    const response = await axios.post(`${baseUrl}/${url}`, body, {
          headers : {
            Authorization : `Bearer ${token}`
          }
        })

        return response
 }
 

 
 
  