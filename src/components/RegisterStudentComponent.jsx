import axios from "axios";
import React, { useState } from "react";

const RegisterStudentComponent=()=>{
    //setting up hooks
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPasword]=useState('')
    const [role,setRole]=useState('')
    const [nationalId,setNationalId]=useState('')
    const [universityName,setUNiversityName]=useState('')
    const [courseName,setCourseName]=useState('')
    const [yearOfStudy,setYearOfStudy]=useState('')

    //user interaction
    const [error,setError]=useState('')
    const [success,setSuccess]=useState('')
    const [loading,setLoading]=useState('')

    //handle submission
    const handleSubmit=async(e)=>{
        e.preventDefault()
        setError('')
        setLoading("Registering Student Account...")
        try {
            const data={name,email,password,role,nationalId,universityName,courseName,yearOfStudy}
            const res=await axios.post("https://schoolapi-yp5x.onrender.com/api/student/register",data)
            if(res.data.newStudent){
                setLoading("")
                setSuccess(res.data.message)
                alert("Registration Successful ! You will be redirected to login")
                navigate('/login')
            }
            setLoading('')
            setError(res.data.message)
        } catch (error) {
            console.log(error)
            setError(error.message)
            setLoading("")
        }
    }
    return(
        <div className="conatiner mt-5" style={{}}>

        </div>
    )








}
export default RegisterComponent