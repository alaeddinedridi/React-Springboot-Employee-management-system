import axios from 'axios'
import React,{useState,useEffect} from 'react'
import Layout from '../components/Layout'
import classes from '../styles/AddEmployee.module.css'
import {useLocation,useParams} from 'react-router-dom'
const AddEmployee = () => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const location = useLocation()
    const {id} = useParams()
    const [add, setAdd] = useState(null);
    useEffect(()=>{
       if (location.pathname==="/employee/add"){
            setAdd(true)
       }else{
           setAdd(false)
       }
    },[])

    const submitHandler=async (e)=>{
        e.preventDefault()
        if (add){
            addEmployee()
        }else{
            updateEmployee()
        }
    }

    const addEmployee=async ()=>{
        const {data} = axios.post("http://localhost:8080/api/v1/employee/add",
        {
            firstName,
            lastName,
            email
        })
    }

    const updateEmployee =async ()=>{
    
        const {data} = axios.put("http://localhost:8080/api/v1/employees/update/"+id,
        {
            firstName,
            lastName,
            email
        })
        console.log(data)
    }
    return (
        <Layout>     
            <form className={classes.form} onSubmit={submitHandler}>
                <h2>Add Employee</h2>
                <input type="text" className={classes.input} placeholder="First Name" onChange={(e)=>setFirstName(e.target.value)} />
                <input type="text" className={classes.input} placeholder="Last Name" onChange={(e)=>setLastName(e.target.value)} />
                <input type="text" className={classes.input} placeholder="E-mail" onChange={(e)=>setEmail(e.target.value)} />
                <button type="submit" className={classes.btn}>{add ? "Add" : "Update"}</button>
            </form>
        </Layout>
    )
}

export default AddEmployee
