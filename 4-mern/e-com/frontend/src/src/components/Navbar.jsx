import { Link } from "react-router-dom";



const Navbar = () => {
  return (
    <nav className='bg-blue-600 text-white shadow-lg'>
      <div className='container mx-auto px-4'>
        <div className='flex justify-between items-center py-4'>
          <Link to="/" className="text-2xl font-bold hover:text-blue-200">smart com</Link>

          <div className='flex items-center gap-5'>
              <Link to="/">Products</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/admin">Admin</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
              <button>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
