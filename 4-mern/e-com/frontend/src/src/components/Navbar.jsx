import { Link, useNavigate} from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";


const Navbar = () => {

  const {user, logout} = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  }



  return (
    <nav className='bg-blue-600 text-white shadow-lg'>
      <div className='container mx-auto px-4'>
        <div className='flex justify-between items-center py-4'>
          <Link to="/" className="text-2xl font-bold hover:text-blue-200">smart com</Link>

          <div className='flex items-center gap-5'>
              <Link to="/">Products</Link>
              <Link to="/cart">Cart</Link>

              {user ? (
                <>
                 {user.isAdmin && (
                     <Link to="/admin">Admin</Link>
                 )}
                 <span className="text-sm">{user.name}</span>
                 <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
                </>
              ) : (
                <>
                 <Link to="/login">Login</Link>
                 <Link to="/register">Register</Link>
                </>
              )}
              
             
              
              
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
