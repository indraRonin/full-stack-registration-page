import React from 'react'
import {useState} from 'react'
import './index.css'

function Form(){

    const initialUser = {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        phone: ""
    };

    const [user,setUser] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        phone: ""
    })

    function handleInputChange(e){
        const {name,value} = e.target;
        setUser((prev)=>{
            return ({...prev, [name]:value});
        })
    }

    async function handleSubmit(event){
            event.preventDefault();
            try {
                const response = await fetch(`http://127.0.0.1:3000/api/auth/register`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            })
            console.log(response);
            if(response.ok){setUser(initialUser);}
            }

            catch (error) {
                console.log("registration failed", error);
            }

            console.log(user);
            
            
    }

    return(
        <form className='myForm' onSubmit={handleSubmit}>
            <div className="container">
                <h2>Register Here ✅</h2>

                <label htmlFor="firstName" className='label-tag'>
                    <b>First Name</b>
                </label>
                <input 
                type="text" 
                name="firstname"
                placeholder='Enter First Name'
                value={user.firstname}
                onChange={handleInputChange}
                className='input-elements'
                required
                />

                <label htmlFor="lastName" className='label-tag'>
                    <b>Last Name</b>
                </label>
                <input 
                type="text" 
                name="lastname"
                placeholder='Enter Last Name'
                value={user.lastname}
                onChange={handleInputChange}
                className='input-elements'
                required
                />

                <label htmlFor="email" className='label-tag'>
                    <b>Email Id</b>
                </label>
                <input 
                type="text" 
                name="email"
                placeholder='Enter Email Id'
                value={user.email}
                onChange={handleInputChange}
                className='input-elements'
                required
                />

                <label htmlFor="password" className='label-tag'>
                    <b>Password</b>
                </label>
                <input 
                type="text" 
                name="password"
                placeholder='Enter Password'
                value={user.password}
                onChange={handleInputChange}
                className='input-elements'
                required
                />

                <label htmlFor="phone" className='label-tag'>
                    <b>Phone</b>
                </label>
                <input 
                type="text" 
                name="phone"
                placeholder='Enter Phone Number'
                value={user.phone}
                onChange={handleInputChange}
                className='input-elements'
                required
                />

                <button type='submit' className='submit-btn'>Submit</button>
            </div>
        </form>
    )
}

export default Form;