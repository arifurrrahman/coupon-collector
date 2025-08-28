import { Link, useNavigate } from "react-router-dom";
import auth from './../firebase/firebase.config';
import { updateProfile } from "firebase/auth";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../Provider/AuthProvider";
import { Helmet } from "react-helmet-async";


const AuthRegistration = () => {
    const { handleCreateUser,handleGoogleLogin, handleLogOut }=useContext(AuthContext)
    const [showPassword, setShowPassword] = useState(true)
    const [error, setError] = useState('')

    const navigate = useNavigate()

    const handleSubmitForm = e => {
        e.preventDefault()
        const name = e.target.name.value
        const email = e.target.email.value
        const photoURL = e.target.photoURL.value;
        const password = e.target.password.value
        setError('')
        if (password.length < 6) {
            setError('Password must be greater than 6 character!')
            return;
        }
        if (!/[A-Z]/.test(password)) {
            setError('Password must contain at least one uppercase letter!')
            return;
        }
        if (!/[a-z]/.test(password)) {
            setError('Password must contain at least one lowercase letter!')
            return;
        }
        handleCreateUser(email, password)
            .then(() => {

                const profile = {
                    displayName: name,
                    photoURL: photoURL
                }

                updateProfile(auth.currentUser, profile)
                    .then(() => { 
                        handleLogOut()
                        .then(() => {
                            toast.success('Registration Successful! Please log in.');
                            navigate('/auth/login');
                        });
                     })
                    .catch(() => { })
            })
            .catch((error) => {
                toast.error(error.message)
            })
        e.target.reset()
    }

    const handleGoogleRegistration = (e) => {
        handleGoogleLogin()
            .then(() => {
                handleLogOut()
                        .then(() => {
                            toast.success('Registration Successful! Please log in.');
                            navigate('/auth/login');
                        });
            })
            .catch((error) => {
                toast.error(error.message)
            })
        e.preventDefault()
    }



    return (
        <div className="bg-[#F3F3F3] min-h-screen font-poppins pt-25">
            <Helmet>
                    <title>Register Here</title>
                  </Helmet>
            <div className="h-[120vh] flex  justify-center">
                <div className="lg:w-[50%] md:w-[90%] w-[90%] mx-auto h-[85%] bg-white flex flex-col items-center justify-center py-14 rounded-xl">
                    <form onSubmit={handleSubmitForm} className="lg:w-[60%] md:w-[80%] w-[90%] lg:space-y-3 md:space-y-1 py-5 space-y-1">
                        <div className="text-center">
                            <h1 className="text-3xl font-bold">Register Your Account!</h1>
                        </div>
                        <hr className="border border-[#E7E7E7]" />
                        <div>
                            <label className="label">
                                <span className="text-xl text-black font-bold mb-2">Your Name</span>
                            </label>
                            <input name="name" type="text" placeholder="Enter your Name" className="input w-full bg-[#F3F3F3] py-6" required />
                        </div>
                        <div>
                            <label className="label">
                                <span className="text-xl text-black font-bold mb-2">Photo URL</span>
                            </label>
                            <input name="photoURL" type="text" placeholder="Enter your photo URL" className="input w-full bg-[#F3F3F3] py-6" required />
                        </div>
                        <div>
                            <label className="label">
                                <span className="text-xl text-black font-bold mb-2">Email address</span>
                            </label>
                            <input name="email" type="email" placeholder="Enter your email address" className="input w-full bg-[#F3F3F3] py-6" required />
                        </div>
                        <div className="relative">
                            <label className="label">
                                <span className="text-xl text-black font-bold mb-2">Password</span>
                            </label>
                            <input name="password" type={showPassword ?
                                'password' : 'text'
                            } placeholder="Enter your password" className="input w-full bg-[#F3F3F3] py-6" required />
                            <button type="button" className="absolute right-3 top-13" onClick={() => setShowPassword(!showPassword)}>{showPassword ?
                                <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>
                            }</button>
                            {
                                error && <p className="text-red-600">{error}</p>
                            }
                        </div>
                        <div className="text-center">
                            <button onClick={handleGoogleRegistration} className="btn text-lg"><FcGoogle />Register Using Google</button>
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn bg-[#403F3F] w-full text-white">Register</button>
                        </div>
                        <div className="text-center">
                            <h1 className="text-[#706F6F]">Already have an Account?  <span className="text-[#FF8C47] font-bold"><Link to="/auth/login">Login</Link></span></h1>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuthRegistration;