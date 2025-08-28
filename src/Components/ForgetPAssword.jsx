import { sendPasswordResetEmail } from "firebase/auth";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import auth from "../firebase/firebase.config";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import { Helmet } from "react-helmet-async";


const ForgetPAssword = () => {
    const [email, setEmail]=useState("")
    const navigate=useNavigate()
    const location=useLocation()
    const {handleLogOut}=useContext(AuthContext)
    useEffect(()=>{
      if(location.state?.email){
        setEmail(location.state.email)
      }
    },[location.state])

    const handleResetPassword=(e)=>{
        e.preventDefault()
        if(!email){
          return toast.error("Enter Your Email First!!")
        }
        sendPasswordResetEmail(auth, email)
        .then(()=>{
          handleLogOut()
            navigate('/auth/login')

          toast.success('Sent Password Reset Email')
        })
        .catch(()=>{})
        e.target.reset()
      }
    return (
        <div>
          <Helmet>
            <title>Reset Password Here</title>
          </Helmet>
            <div className="bg-[#F3F3F3] min-h-screen font-poppins flex flex-col justify-center ">
      <div className="h-[80vh] flex items-center justify-center">
        <div className="lg:w-[50%] md:w-[70%] w-[90%] mx-auto h-full bg-white flex flex-col items-center justify-center py-14 rounded-xl">
          <form onSubmit={handleResetPassword}  className="lg:w-[60%] md:w-[90%] w-[90%] h-full space-y-10">
            <div className="text-center">
              <h1 className="text-3xl font-bold">Login Your Account!</h1>
            </div>
            <hr className="border border-[#E7E7E7]" />
            <div>
              <label className="label">
                <span className="text-xl text-black font-bold mb-2">Email address</span>
              </label>
              <input onChange={(e)=>setEmail(e.target.value)} name="email" value={email} type="email" placeholder="Enter your email address" className="input w-full bg-[#F3F3F3] py-6" required/>
            </div>
            <div className="form-control mt-6">
              <button className="btn bg-[#403F3F] w-full text-white">Reset Password</button>
            </div>
          </form>
        </div>
      </div>
    </div>
        </div>
    );
};

export default ForgetPAssword;