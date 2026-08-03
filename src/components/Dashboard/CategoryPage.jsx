import { Button, Switch, Textarea, TextInput } from "@mantine/core"
import { useEffect, useState } from "react"
import { GetRequest, PostRequest } from "../../services/http"

const CategoryPage = () => {
const [categoryData,setCategoryData] = useState({
  title : "",
  description : "",
  status : true
})

const [categories,setCategories] = useState([])


 const handleChange = (e)=> {
   const {name,value} = e.target

  setCategoryData((prev) => ({
    ...prev,
    [name]: value,
  }));

 }

 const getAllCategories = async ()=> {
  const response  = await GetRequest("category/getAllCategories")
  setCategories(response.data)
 }


 useEffect(()=> {
  getAllCategories()
 },[])

 const handleSubmit = async()=> {
try {
  const response  = await  PostRequest("category/create",categoryData)
  alert("Category created successfully")

  
  setCategoryData({
    title: "",
    description : ""
  })

  getAllCategories()

} 
catch (err) {
  alert(err)
}
 }

 console.log(categories,"cateee")
  return (
    <div className="">
        <div className="">
          <TextInput label = "title" value={categoryData.title} onChange={handleChange} name="title"/>
          <Textarea label = "description" value={categoryData.description} onChange={handleChange} name="description"/>
       <Button onClick={handleSubmit} className="mt-4">Submit</Button>
        </div>

        <div>
        <div className="overflow-x-auto rounded-2xl mt-4 bg-white shadow-lg border border-gray-200">
      <table className="min-w-full">
        <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">Title</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">
              Description
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold">
              Status
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {categories.map((task) => (
            <tr
              key={task._id}
              className="hover:bg-blue-50 transition duration-200"
            >
              <td className="px-6 py-4 font-medium text-gray-700">
                {task._id}
              </td>

              <td className="px-6 py-4 font-semibold text-gray-900">
                {task.title}
              </td>

              <td className="px-6 py-4 text-gray-600">
                {task.description}
              </td>

              <td className="px-6 py-4 text-center">
                {/* <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold `}
                >
                  {task.status ? 'Active' : "Inactive" }
                </span> */}
                <Switch checked={task.status}/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
        </div>
        </div>
    </div>
  )
}

export default CategoryPage