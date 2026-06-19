import RootImage from '../components/RootImage';
import '../styles/home.css'

import { Link } from "react-router-dom";
function Home() {
    return (
        <div className="home-container">
           <RootImage />
            <div className="content-con">
                <div className="admin-login-con">
                    <Link to='/login/admin'>
                        <span>Admin Login</span>
                    </Link>
                </div>
                <div className="admin-login-con">
                     <Link to='/login/employee'>
                        <span>Employee Login</span>
                    </Link>
                </div>

            </div>

        </div>
    )
}

export default Home