
import { BrowserRouter, Route, Routes } from "react-router";

import Todolist2 from "./components/todolist/Todolist2";
import Athena from "./Athena";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Todolist from "./components/todolist/Todolist"
import { Course } from "./components/Course";
import { Products } from "./components/ProductsPage";
import { NewsList } from "./components/news/NewsList";
import MantineUi from "./components/MantineUi";
import Blogs from "./components/Blogs/Blogs";
import Login from "./components/Login";
import { useContext, useState } from "react";
import AuthContext from "./context/AuthContext";

function App() {


  const {name} = useContext(AuthContext)

  return (
    <>
 <div className="flex justify-center">
   

   <h1> {name}</h1>

 </div>
   <Navbar  />
    <Routes>
        

    <Route path="blog" element= {<Blogs/>} />
    <Route path="login" element= {<Login />} />
    <Route path="mantine" element= {<MantineUi/>} />
    <Route path="todo/todo2" element= {<Todolist/>} />
    <Route path="/" element = {<Athena/>}/>
    <Route path="products" element = {<Products />} />
    <Route path="products/:id" element = {<Course/>}/>
    <Route path="news" element = {<NewsList/>}/>
    <Route path="*" element = {<h1>Page not found</h1>} />
 
    

    </Routes>



   {/* <Footer/> */}





  
{/* <div className="flex  h-screen justify-center items-center flex-col">

    <h1 className="text-red">Hello world</h1>
    <p className="">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi numquam distinctio beatae eaque maxime reiciendis, culpa eius, aperiam repudiandae, animi quod! Recusandae esse a, cupiditate repellendus incidunt dolores fuga sed.</p>

    <button className="p-5">button</button>
    <h3>Hello world again </h3>
  <App2/> 
</div> */}
{/* <Athena/> */}



  {/* //component */}
  


    </>
  )
}

export default App;
