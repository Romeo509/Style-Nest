import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Fade from './components/Fade/Fade'
import MobileView from './components/MobileView/MobileView'
import Recommended from './components/Recommended/Recommended'
import Footer from './components/Footer/Footer'
// Category components
import JustForYou from './components/Categories/JustForYou'
import NewIn from './components/Categories/NewIn'
import Sale from './components/Categories/Sale'
import WomenClothing from './components/Categories/WomenClothing'
import Beachwear from './components/Categories/Beachwear'
import Kids from './components/Categories/Kids'
import Curve from './components/Categories/Curve'
import MenClothing from './components/Categories/MenClothing'
import UnderwearSleepwear from './components/Categories/UnderwearSleepwear'
import Shoes from './components/Categories/Shoes'
import HomeKitchen from './components/Categories/HomeKitchen'
import JewelryAccessories from './components/Categories/JewelryAccessories'
import Beauty from './components/Categories/Beauty'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={
            <>
              <Fade />
              <MobileView />
              <Recommended />
            </>
          } />
          <Route path="/just-for-you" element={<JustForYou />} />
          <Route path="/new-in" element={<NewIn />} />
          <Route path="/sale" element={<Sale />} />
          <Route path="/women-clothing" element={<WomenClothing />} />
          <Route path="/beachwear" element={<Beachwear />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/curve" element={<Curve />} />
          <Route path="/men-clothing" element={<MenClothing />} />
          <Route path="/underwear-sleepwear" element={<UnderwearSleepwear />} />
          <Route path="/shoes" element={<Shoes />} />
          <Route path="/home-kitchen" element={<HomeKitchen />} />
          <Route path="/jewelry-accessories" element={<JewelryAccessories />} />
          <Route path="/beauty" element={<Beauty />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App