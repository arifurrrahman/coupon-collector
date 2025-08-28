import { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Navigate, useLocation } from "react-router-dom";
import { PropTypes } from 'prop-types';


const PrivateCompHolder = ({children}) => {
    const {user}=useContext(AuthContext)
    const location=useLocation()
    if(user && user?.email){
        return children
    }
    return <Navigate state={location.pathname} to='/auth/login'></Navigate>
};


PrivateCompHolder.propTypes = {
    children: PropTypes.node.isRequired,
};



export default PrivateCompHolder;