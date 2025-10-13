import React from 'react'
import classes from '../styles/Layout.module.css'
import NavbarItem from './NavbarItem'

const Layout = ({children}) => {
    return (
        <div>
            <header className={classes.navbar}>
                <div>Employee Management System</div>
                <nav className={classes.navitems}>
                    <NavbarItem title="Employees" location="/"/>
                    <NavbarItem title="Add Employee" location="/employee/add" />
                </nav>
            </header>
            <main className={classes.container}>
                {children}
            </main>
            <footer className={classes.footer}>
                All rights reserved bro ;)
            </footer>
        </div>
    )
}

export default Layout
