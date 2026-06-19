import { Link, useNavigate } from "react-router-dom"
import '../styles/login.css'
function AdminLogin() {
    const navigate = useNavigate();

    const submitHandler = (e) =>{
        e.preventDefault();
        navigate('/dashboard')
    }
  return (
    <div className="login-con">
        <h2>Admin Login</h2>

        <div className="login-form">
            <form action="" onSubmit={submitHandler}>
                <div className="login-form-div">
                    <label htmlFor="">Email</label>
                    <input name="email" placeholder="Enter Your email" />
                </div>
                  <div className="login-form-div">
                    <label htmlFor="">Password</label>
                    <input name="email" placeholder="Enter Your password" />
                </div>

                    <button className="login-btn" >Login</button>
                    <div className="login-footer">
                        Already have account ? <Link to='/register'>Register</Link>


                </div>
            </form>

        </div>
    </div>
  )
}

export default AdminLogin