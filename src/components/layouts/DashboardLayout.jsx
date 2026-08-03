import { Link, Outlet } from 'react-router'

const DashboardLayout = () => {
  return (
    <div className=''>
      <div className='flex justify-between items-center bg-gray-400 h-20 text-white px-20'>
        <div>
          Dashboard
        </div>
        <button className=' px-8 py-2 h-auto w-auto bg-black '>
          Logout
        </button>

      </div>
           <div className="flex gap-8 w-full">
             <div className='flex flex-col gap-4 p-4 bg-black h-[90vh] text-white w-1/6'>
                <Link to={"/dashboard"}>Dashboard</Link>
                <Link to={"category"}>Category</Link>
                <Link to={"blogs"}>Blogs</Link>
            </div>
            <div className='w-5/6'>
              <Outlet/>
            </div>
           </div>
    </div>
  )
}

export default DashboardLayout