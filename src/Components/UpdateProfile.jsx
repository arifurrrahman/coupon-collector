import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { updateProfile } from "firebase/auth";
import auth from "../firebase/firebase.config";
import { Helmet } from "react-helmet-async";


const UpdateProfile = () => {
    const navigate=useNavigate()
    const handleSubmitForm=e=>{
        e.preventDefault()
        const name=e.target.name.value 
        const image=e.target.imageURL.value

        const profile={
                displayName:name,
                photoURL:image

            }
        
        updateProfile(auth.currentUser, profile)
        .then(()=>{
            <Toaster></Toaster>
            toast.success("Profile Updated!")
            navigate('/profile')
        })
        .catch(()=>{
        })
        
        e.target.reset()
    }
    return (
        <div>
            <Helmet>
                <title>Update Your Profile</title>
            </Helmet>
            <div className="min-h-[calc(100vh-280px)] flex  justify-center mt-3">
                <div className="lg:w-[50%] md:w-[70%] w-[90%] mx-auto h-[85%] bg-white flex flex-col items-center justify-center py-14 rounded-xl">
                    <form  onSubmit={handleSubmitForm} className="lg:w-[60%] md:w-[90%] w-[90%] h-full space-y-7">
                        <div className="text-center">
                            <h1 className="text-3xl font-bold">Update Your Information!</h1>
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
                            <input name="imageURL" type="text" placeholder="Enter Photo URl" className="input w-full bg-[#F3F3F3] py-6" required />
                        </div>
                        
                        <div className="form-control mt-6">
                            <button className="btn bg-[#403F3F] w-full text-white">Update</button>
                        </div>
                        <div className="text-center">
            </div>
            </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateProfile;