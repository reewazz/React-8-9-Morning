import React, { useEffect, useState } from 'react'
import axios from "axios"
import BlogCard from './BlogCard'
import { useDisclosure } from '@mantine/hooks';
import { Modal, Button, TextInput, Textarea, NumberInput } from '@mantine/core';



const Blogs = () => {
    const [blogs,setBlogs] = useState([])
      const [opened, { open, close }] = useDisclosure(false);
      const [blogData,setBlogData] = useState ({
        title : "",
        description : "",
        author : "",
        image : "",
        likes : 0,
        category : "6a56f85b72d180b8dbe19b56"
      })

    const token  = localStorage.getItem("token")


    const getBlogsFromBackend = async()=> {
        const response = await axios.get('http://localhost:8000/blog/getAllBlogs', {
          headers : {
            Authorization : `Bearer ${token}`
          }
        })
     setBlogs(response.data)
    }

    useEffect(()=> {
        getBlogsFromBackend()
    },[])

   const handleChange = (e)=> {
   const {name,value} = e.target

  setBlogData((prev) => ({
    ...prev,
    [name]: value,
  }));


 }

 const handleSubmit = async()=> {
  console.log (blogData)
  try {
    const response  = await axios.post("http://localhost:8000/blog",blogData)
    alert("Blog created successfully")

    setBlogData ({
      title : "",
        description : "",
        author : "",
        image : "",
        likes : 0,
        category : "6a56f85b72d180b8dbe19b56"
    })
    getBlogsFromBackend()
    close()
    

  }
  catch(error) {
    alert(error)
  }
 }

    console.log(blogs,"blogs from backend")
  return (
    <div>
      <div className='text-center '>
    <Button  onClick={open}>
        Create Blog
      </Button>      </div>

      <div className='grid grid-cols-3 gap-8 px-20'>
        {
          blogs.map((item,index)=> (
            <BlogCard key={index} blog={item}/>
          ))
        }

      </div>
         <Modal opened={opened} onClose={close} title="Create Blog">
          <TextInput label="title" value={blogData.title} onChange={handleChange} name='title' />
          <TextInput value={blogData.image} onChange={handleChange} name='image' label="image" />
          <TextInput value={blogData.author} onChange={handleChange} name='author' label="author" />
        <Textarea value={blogData.description} onChange={handleChange} name='description' label = "description"/>
        <NumberInput value={blogData.likes}
          onChange={(value) =>
    setBlogData((prev) => ({
      ...prev,
      likes: value,
    }))
  } name='likes' label = "likes"/>
       <div className='flex justify-end py-4'>
         <Button onClick={handleSubmit}>Add</Button>
       </div>
      
      </Modal>

    </div>
  )
}

export default Blogs