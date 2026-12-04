import { useState } from "react"

export default function Form(){

    const[formdata,setFormData]=useState({
        fullname:'Rahul Kumar',
        email:'geeks@12345gmail.com',
        password:'',
        confirm_password:'',
        gender:[],
        dob:'2009-06-10',
        address:'Noida Sector 137'
    }) 

    const handleChange= (e)=>{
        const {name,value,type,checked}=e.target
        if (type === "checkbox") {
    setFormData((prevState) => ({
      ...prevState,
      gender: checked
        ? [...prevState.skill, value]
        : prevState.gender.filter((item) => item !== value),
    }));
  } else {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }
        
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(formdata)
    }

    


    return(
    <div className="form-container">
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>User personal information</legend>

                <label htmlFor="fullname">Enter your full name</label>
                <input type="text" id="fullname" name="fullname" value={formdata.fullname} onChange={handleChange}/>

                <label htmlFor="email">Enter your email</label>
                <input type="email" id="email" name="email" value={formdata.email} onChange={handleChange}/>

                <label htmlFor="password">Enter your password</label>
                <input type="password" id="password" name="password" onChange={handleChange}/>

                <label htmlFor="confirm_password">Confirm your password</label>
                <input type="password" id="confirm_password" name="confirm_password" onChange={handleChange}/>

                <label>Enter your gender</label>
                <div className="radio-group">
                    <label><input type="radio" name="gender" value="male" onChange={handleChange}/> Male</label>
                    <label><input type="radio" name="gender" value="female" onChange={handleChange}/> Female</label>
                    <label><input type="radio" name="gender" value="others" onChange={handleChange}/> Others</label>
                </div>

                <label htmlFor="dob">Enter your Date of Birth</label>
                <input type="date" id="dob" name="dob" value={formdata.dob} onChange={handleChange}/>

                <label htmlFor="address">Enter your Address:</label>
                <textarea id="address" name="address" value={formdata.address} onChange={handleChange}></textarea>

                <button type="submit" className="submit-btn">submit</button>
            </fieldset>
        </form>
    </div>
    )
}