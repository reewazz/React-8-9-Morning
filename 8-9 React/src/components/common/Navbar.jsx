import { Link, NavLink } from "react-router"

function Navbar () {
    return (
        <div>
            <div className="flex md:hidden justify-end p-6">
Menu
            </div>
       
         <nav class="hidden  md:flex justify-between items-center py-6 px-20">
        <h1 class="text-[#F24E1A] font-bold text-2xl">Athena</h1>
        <div class="flex gap-12">
            <NavLink to="/">Home</NavLink>
          
           <NavLink to = {"products"}>Products</NavLink>

           <Link to={"blog"}>Blog</Link>
           <Link to={"todo/todo2"} >Todo2 </Link>
           <Link to={"course/details"} >Course </Link>
           <Link to={"news"} >News </Link>
        </div>

    </nav>
    
</div>
    )
}

export default Navbar