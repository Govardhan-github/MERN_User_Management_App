import { Link } from "react-router-dom"
import RootImage from "../components/RootImage"
import '../styles/login.css'

function Register() {
    return (
        <div className="home-container">
            <RootImage />
            <div className="content-con">
                <div className="login-con">
                    <h2>Register</h2>

                    <div className="login-form">
                        <form action="">
                            <div className="login-form-div">
                                <label htmlFor="">Full Name</label>
                                <input name="email" placeholder="Enter Your Full Name" />
                            </div>

                            <div className="login-form-div">
                                <label htmlFor="">Email</label>
                                <input name="email" placeholder="Enter Your email" />
                            </div>

                            <div className="login-form-div">
                                <label htmlFor="">Mobile</label>
                                <input name="email" placeholder="Enter Your email" />
                            </div>

                            <div className="login-form-div">
                                <label htmlFor="">Password</label>
                                <input name="email" placeholder="Enter Your password" />
                            </div>
                            <div className="login-form-div">
                                <label htmlFor=""> Confirm Password</label>
                                <input name="email" placeholder="Enter Your confirm password" />
                            </div>

                            <button className="login-btn">Sign in</button>
                            <div className="login-footer">
                                Dont have account ? <Link to='/'>Login</Link>


                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register