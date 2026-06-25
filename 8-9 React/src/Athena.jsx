import { useEffect, useState } from "react"
import templeimg from "./assets/temple.png"
import Footer from "./components/common/Footer"
import Navbar from "./components/common/Navbar"

function Athena (){
    
//   state

const [color,setColor] = useState("gray")

const [count,setCount] = useState(0)

const [show,setShow] = useState(false)

const [fruit,setFruit] = useState("")
const [todolist,setTodolist] = useState([])

useEffect(()=>{
   const abc =  JSON.parse(localStorage.getItem("fruitList"))
 const todoarray = JSON.parse(localStorage.getItem("todolist"))
   setFruit (abc)
   setTodolist(todoarray || [])

},[])

const [user,setUser] = useState( {
    name: "riwaj",
    age:10,
    address : "lagankhel"
} )


    function increase (){
       setCount(count+1)
            console.log(count)
    }


    console.log(show)
    return (
        <>
        

  <div className="px-10 flex gap-2">
      <button onClick={()=>setCount(count-1)} className="border border-gray-400 px-4">-</button>

    <h1>{fruit.price}</h1>

    <button onClick={increase} className="border border-gray-400 px-4">+</button>
  </div>

  <div className="px-10 py-2">
    <div  className="h-20 w-20  rounded-full" style={{ backgroundColor:color }}></div>
    <div className="flex gap-2">
        
    <button onClick={()=>setColor("red")} className="border border-gray-400 px-4">red</button>
    <button onClick={()=>setColor("yellow")} className="border border-gray-400 px-4">yellow</button>
    <button onClick={()=>setColor("green")} className="border border-gray-400 px-4">green</button>
     
    
   <input type= {show ===true ? "text" : "password" } className="border border-gray-400" />

   {/* <input type="text" /> */}

   <button onClick={()=>setShow(!show)} className="border border-gray-400 px-4">
   {show ? "hide" : "show" }
   </button>

    </div>
  </div>
    
    <div class="flex justify-between items-center h-[80vh] py-6 px-20">

         <div class=" w-1/2">

        <h2 className="text-xl font-semibold">Some Catchy Line</h2>
        <h3>Line to support the catchy line</h3>
        <p>Id orci malesuada elit urna nibh. At velit suspendisse mi mauris sed nunc. In sit mi sit dictumst. Vel sed lectus in egestas platea nibh nibh feugiat. Tellus sollicitudin netus nunc sem. Cursus facilisis risus pulvinar velit. Tincidunt eu.</p>
        <button className="bg-[#F24E1A] rounded-sm py-2.5 px-6 text-white font-bold mt-2 hover:bg-[#a42d09] hover:text-orange-200">Get Started</button>

        </div>


        

        <div class="imagearea">
            <img src={templeimg} alt="temple image"/>
        </div>
        </div>

           { todolist?.map((item,index)=> (
            <li key={index}>{item}</li>
        ))

}
  


        <Footer/>
        </>
    )
}

export default Athena