import Navbar from '../common/Navbar'
import Footer from '../common/Footer'
import { Outlet } from 'react-router'

const AppLayout = () => {
  return (
    <>
<Navbar/>

<Outlet/>

<Footer/>
    </>
  )
}

export default AppLayout