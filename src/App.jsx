import React from 'react'
import Dashboard from './components/Dashboard'
import FoodItems from './components/Food_Items'
import Groseries from './components/Groseries'
import Hotels from './components/Hotels'
import Get_app from './components/Get_app'
import Footer from './components/Footer'
import Footer_Brics from './components/Footer_Brics'
function App() {
  return (
    <div>
      <Dashboard></Dashboard>
      <FoodItems></FoodItems>
      <Groseries></Groseries>
      <Hotels></Hotels>
      <Get_app></Get_app>
      <Footer_Brics></Footer_Brics>
      <Footer></Footer>
    </div>
  )
}

export default App