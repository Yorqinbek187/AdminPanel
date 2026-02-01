import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

const Loyout = () => {
  return (
    <div className="layout">
      <Sidebar />

      <main className="main-box">
        <Outlet />

        <div className="welcome">
          <h1 className="layout__title">
            <span className="arrow">⇦</span> Salom! Sahifani tanlang
          </h1>
          <p className="layout__desc">
            Chap tomondagi menyudan kerakli bo‘limni tanlashingiz mumkin
          </p>
        </div>
      </main>
    </div>
  )
}

export default Loyout
