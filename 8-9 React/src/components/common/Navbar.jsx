import { useContext } from "react"
import { Link, NavLink } from "react-router"
import CounterContext from "../../context/CounterContext"
import AuthContext from "../../context/AuthContext"

function Navbar () {
    const {email} = useContext(AuthContext) 

    const {count,setCount} = useContext(CounterContext)
    return (
        <div>
            <div className="flex md:hidden justify-end p-6">
Menu
            </div>
       
         <nav class="hidden  md:flex justify-between items-center py-6 px-20">
       <Link to={"/"}>
        <h1 class="text-[#F24E1A] font-bold text-2xl">{count}</h1></Link>
        <button onClick={()=>setCount(count+1)}>inc</button>
        <div class="flex gap-12">
            <NavLink to="/">Home</NavLink>
          
           <NavLink to = {"products"}>Products</NavLink>

           <Link to={"blog"}>Blog</Link>
           <Link to={"todo/todo2"} >Todo2 </Link>
           <Link to={"course/details"} >Course </Link>
           <Link to={"news"} >News </Link>
        </div>
        <div className="flex gap-8">
            {email!==null ? email : 
<>
           <Link to={"/login"}> <button className="bg-black text-white rounded-sm py-2 px-4 cursor-pointer">Login</button></Link>
            <button className="bg-black text-white rounded-sm py-2 px-4">Signup</button>
            </>
}
        
        </div>

    </nav>
    
</div>
    )
}

export default Navbar