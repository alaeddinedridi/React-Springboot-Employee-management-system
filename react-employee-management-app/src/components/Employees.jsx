import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios';
import classes from '../styles/Employees.module.css'
const Employees = () => {
    const [employees, seteEmployees] = useState([])

    const getEmployees =async ()=>{
        const { data } =await axios.get("http://localhost:8080/api/v1/employees")
        seteEmployees(data)
    }

    useEffect(() => {
        getEmployees()
    }, [])
    return (
        <div className={classes.container}>
            <h1>Employees List</h1>
            <div className={classes.row}>
                <div className={classes.col+" "+classes.label}>#</div>
                <div className={classes.col+" "+classes.label}>FirstName</div>
                <div className={classes.col+" "+classes.label}>LastName</div>
                <div className={classes.col+" "+classes.label}>Email</div>
            </div>
            {employees.map((employee,index)=><div className={classes.row} key={index}>
                <div className={classes.col}>{index+1}</div>
                <div className={classes.col}>{employee.firstName}</div>
                <div className={classes.col}>{employee.lastName}</div>
                <div className={classes.col}>{employee.email}</div>
            </div>)}
        </div>
        
    )
}

export default Employees
