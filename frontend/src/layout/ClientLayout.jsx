import React from 'react'
import Topbar from '../components/Topbar'
import Header from '../components/Header'
import Category from '../components/Category'
import Banner from '../components/Banner'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

const ClientLayout = () => {
  return (
    <>
        <Topbar />
        <Header />
        <Category />
        
        <Outlet />

        <Footer />
    </>
  )
}

export default ClientLayout