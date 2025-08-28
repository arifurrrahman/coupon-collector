import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useContext, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { FcGoogle } from 'react-icons/fc';
import { AuthContext } from '../Provider/AuthProvider';
import { Helmet } from 'react-helmet-async';

const AuthLogin = () => {
  const [showPassword, setShowPassword] = useState(true)
  const [email, setEmail]=useState('')
  const {handleSignIn, handleGoogleLogin}=useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()


  const handleSubmitForm = e => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    handleSignIn(email, password)
      .then(() => {
        if (location.state == '/profile') {
          toast.success('Successfully logged in!!')
          navigate('/profile')
        }
        else if (location.state == null) {
          toast.success('Successfully logged in!!')
          navigate('/')
        }
        else {
          toast.success('Successfully logged in!!')
          navigate(location.state)
        }

      })
      .catch(() => {
        toast.error("Wrong Password!!")
      })
    e.target.reset()
  }

const handleGoogleSignin=()=>{
  handleGoogleLogin()
  .then(()=>{
    if (location.state == '/profile') {
      toast.success('Successfully logged in!!')
      navigate('/profile')
    }
    else if (location.state == null) {
      toast.success('Successfully logged in!!')
      navigate('/')
    }
    else {
      toast.success('Successfully logged in!!')
      navigate(location.state)
    }
    
  })
  .catch(()=>{
    toast.error('Login Failed!')
  })
}






  return (
    <div className="bg-[#F3F3F3] min-h-screen font-poppins flex flex-col justify-center ">
      <Helmet>
        <title>Log In</title>
      </Helmet>
      <div className="h-[80vh] flex items-center justify-center">
        <div className="lg:w-[50%] md:w-[70%] w-[90%] mx-auto h-full bg-white flex flex-col items-center justify-center lg:py-14 md:py-10 py-4 rounded-xl">
          <form onSubmit={handleSubmitForm} className="lg:w-[60%] md:w-[90%] w-[90%] h-full lg:space-y-5 md:space-y-2 space-y-2">
            <div className="text-center">
              <h1 className="lg:text-3xl md:text-3xl text-3xl font-bold">Login Your Account!</h1>
            </div>
            <hr className="border border-[#E7E7E7]" />
            <div>
              <label className="label">
                <span className="text-xl text-black font-bold mb-2">Email address</span>
              </label>
              <input name="email" onChange={(e)=>setEmail(e.target.value)} type="email"  placeholder="Enter your email address" className="input w-full bg-[#F3F3F3] py-6" required />
            </div>
            <div className="relative">
              <label className="label">
                <span className="text-xl text-black font-bold mb-2">Password</span>
              </label>
              <input name="password" type={showPassword ?
                'password' : 'text'
              } placeholder="Enter your password" className="input w-full bg-[#F3F3F3] py-6" required />
              <button type='button' className="absolute right-3 top-13" onClick={() => setShowPassword(!showPassword)}>{showPassword ?
                <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>
              }</button>
              <Link className='text-sm text-gray-500 underline' state={{email}} to='/forgetPass' >Forgot Password?</Link>
            </div>
            <div className="text-center">
              <button onClick={handleGoogleSignin} className="btn text-lg"><FcGoogle />Login Using Google</button>
            </div>
            <div className="form-control mt-2">
              <button className="btn bg-[#403F3F] w-full text-white">Login</button>
            </div>
            <div className="text-center">
              <h1 className="text-[#706F6F]">Don&apos;t have an Account?  <span className="text-[#FF8C47] font-bold"><Link to="/auth/registration">Register</Link></span></h1>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthLogin;