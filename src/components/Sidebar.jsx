import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <h1 className='logo'>Admin Panel</h1>
      <ul className='menu'>
        <li>
          <NavLink to="students" className={({isActive}) => isActive ? "active" : ""}>
            Students
          </NavLink>
        </li>
        <li>
          <NavLink to="teachers" className={({isActive}) => isActive ? "active" : ""}>
            Teachers
          </NavLink>
        </li>
        <li>
          <NavLink to="dostlar" className={({isActive}) => isActive ? "active" : ""}>
            Okalarim
          </NavLink>
        </li>
        <li>
          <NavLink to="boglanish" className={({isActive}) => isActive ? "active" : ""}>
            Bog'lanish 📞
          </NavLink>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
