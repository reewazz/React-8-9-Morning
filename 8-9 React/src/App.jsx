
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
import DashboardPage from "./components/Dashboard/DashboardPage";
import PrivateRoutes from "./services/PrivateRoutes";
import DashboardLayout from "./components/layouts/DashboardLayout";
import CategoryPage from "./components/Dashboard/CategoryPage";
import BlogsPage from "./components/Dashboard/BlogsPage";
import AppLayout from "./components/layouts/AppLayout";

function App() {


  const {name} = useContext(AuthContext)

  return (
    <>
 <div className="flex justify-center">
   

   <h1> {name}</h1>



 </div>
    <Routes>
        
        <Route path="/" element = {<AppLayout/>}>

    <Route path="blog" element= {<Blogs/>} />
    <Route path="login" element= {<Login />} />
    <Route path="mantine" element= {<MantineUi/>} />
    <Route path="todo/todo2" element= {<Todolist/>} />
    <Route index element = {<Athena/>}/>
    <Route path="products" element = {<Products />} />
    <Route path="products/:id" element = {<Course/>}/>
    <Route path="news" element = {<NewsList/>}/>
    </Route>

    <Route path="*" element = {<h1>Page not found</h1>} />
 

 {/* //for dashboard */}
    <Route path="dashboard" element = {<PrivateRoutes> <DashboardLayout/> </PrivateRoutes>}>

    <Route index element = {<DashboardPage/>}/>
    <Route path="category" element = {<CategoryPage/>}/>
    <Route path="blogs" element = {<BlogsPage/>}/>



    </Route>
    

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
