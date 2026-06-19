import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideMenu from "./SideMenu";

import '../styles/layout.css'

function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className='layout'>
            <Header toggleSidebar={() =>(setSidebarOpen(!sidebarOpen))}/>
            <div className='layout-body'>
                {sidebarOpen && <SideMenu />}
                <main className='main-content'>
                    <Outlet />


                </main>


            </div>


        </div>
    )
}

export default Layout;
