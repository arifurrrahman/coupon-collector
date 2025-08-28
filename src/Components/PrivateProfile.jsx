import { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import profilePicture from '../assets/blank-profile-picture-973460_128.webp'
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";


const PrivateProfile = () => {
    const {user}=useContext(AuthContext)

    return (
        <>
        <Helmet>
            <title>Profile</title>
        </Helmet>
        <div className="py-20 text-center">
            <h1 className="lg:text-3xl text-2xl font-bold mb-8">Welcome {user.displayName}! Your profile is looking great.</h1>
            <div className="lg:w-[40%] bg-[#E3F2FD] min-h-[calc(100vh-280px)] rounded-2xl flex flex-col items-center justify-center mx-auto space-y-2">
                {
                    user && <><img className="w-30 h-20" src={user?.photoURL ? user.photoURL:profilePicture } alt="Profile Picture link is not Valid" />
                    <h1 className="lg:text-6xl text-2xl font-bold">{user.displayName}</h1>
                    <h1 className="lg:text-3xl text-xl font-bold">{user.email}</h1>
                    <Link className="btn lg:text-xl" to='/update'>Update Profile</Link> </>
                    
                }
            </div>
        </div>
        </>
    );
};

export default PrivateProfile;