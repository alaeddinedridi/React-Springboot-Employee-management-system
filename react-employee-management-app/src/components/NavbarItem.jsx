import React from 'react'
import { Link } from 'react-router-dom'
import classes from '../styles/NavbarItem.module.css'
const NavbarItem = ({title,location}) => {
    return (
        <div className={classes.item}>
            <Link to={location} style={{textDecoration:'none',color:'white'}}>{title}</Link>
        </div>
    )
}

export default NavbarItem
