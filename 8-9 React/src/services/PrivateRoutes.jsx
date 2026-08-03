import React from 'react'
import { Navigate } from 'react-router'
import Athena from '../Athena'

const PrivateRoutes = ({children}) => {

    const token = localStorage.getItem("token")

  return (
        token ? children : <Navigate to='/login'/>
  )
}

export default PrivateRoutes