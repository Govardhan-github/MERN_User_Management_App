import { Link } from "react-router-dom";

import '../styles/layout.css'
function SideMenu() {
    return (

        <aside className='sidebar'>
            <ul>
                <li>
                    <Link to="/dashboard">
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link to="/users">
                        Users
                    </Link>
                </li>

                <li>
                    <Link to="/employees">
                        Employees
                    </Link>
                </li>
            </ul>

        </aside>
    )
}

export default SideMenu