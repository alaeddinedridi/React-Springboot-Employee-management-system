import axios from 'axios'
import React,{useState} from 'react'
import Layout from '../components/Layout'
import classes from '../styles/AddEmployee.module.css'
const AddEmployee = () => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")

    const submitHandler=async (e)=>{
        e.preventDefault()
        const {data} = axios.post("http://localhost:8080/api/v1/employee/add",
        {
            firstName,
            lastName,
            email
        })
    }
    return (
        <Layout>     
            <form className={classes.form} onSubmit={submitHandler}>
                <h2>Add Employee</h2>
                <input type="text" className={classes.input} placeholder="First Name" onChange={(e)=>setFirstName(e.target.value)} />
                <input type="text" className={classes.input} placeholder="Last Name" onChange={(e)=>setLastName(e.target.value)} />
                <input type="text" className={classes.input} placeholder="E-mail" onChange={(e)=>setEmail(e.target.value)} />
                <button type="submit" className={classes.btn}>Add</button>
            </form>
        </Layout>
    )
}

export default AddEmployee
