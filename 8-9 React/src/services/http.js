 
import axios from "axios"

    const token  = localStorage.getItem("token")


 export async function GetRequest (url)  { 
    const response = await axios.get(`http://localhost:8000/${url}`, {
          headers : {
            Authorization : `Bearer ${token}`
          }
        })

        return response
 }
 
 export async function PostRequest (url,body)  { 
    const response = await axios.post(`http://localhost:8000/${url}`, body, {
          headers : {
            Authorization : `Bearer ${token}`
          }
        })

        return response
 }
 

 
 
  