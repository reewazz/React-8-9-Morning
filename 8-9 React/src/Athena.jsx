import { useEffect, useRef, useState } from "react"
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

     const inputRef = useRef(null)
  
  const handleFocus = ()=> {
    console.log("clicked")

    inputRef.current.style.backgroundColor = "red"
    
  }
    return (
        <>
        

    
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