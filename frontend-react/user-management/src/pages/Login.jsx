import { useParams } from "react-router-dom";
import RootImage from "../components/RootImage"
import '../styles/home.css';
import AdminLogin from "../components/AdminLogin";
import EmployeeLogin from "../components/EmployeeLogin";


function Login() {
    const { type} = useParams();


   

  return (
     <div className="home-container">
           <RootImage />
            <div className="content-con">

                {type === 'admin' ? (
                    <AdminLogin />
                ) : (
                    <EmployeeLogin />
                )}
            </div>
        </div>
  )
}

export default Login