
import '../styles/layout.css'

function Header({ toggleSidebar }) {
    return (
        <header className="header">
            <button onClick={toggleSidebar}>
                ☰
            </button>

            <h2>User Management</h2>
        </header>
    );
}

export default Header;