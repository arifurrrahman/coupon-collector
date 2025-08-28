import { useContext } from "react";
import { AuthContext } from './../Provider/AuthProvider';
import { Navigate, useLocation } from "react-router-dom";
import Loading from "./Loading";
import PropTypes from "prop-types";


const PrivateComp = ({children}) => {
    const {user, loading}=useContext(AuthContext)
    const location=useLocation()
    if(loading){
        return <Loading></Loading>
    }
    if(user && user?.email ){
        return children
    }
    return <Navigate state={location.pathname} to='/auth/login'></Navigate>
};


PrivateComp.propTypes = {
    children: PropTypes.node.isRequired
};



export default PrivateComp;