import { Link } from "react-router-dom";



const Header = ({text="Review app",bgColor="#333333", textColor="#ffffff"}) => {
 
  return (
    <header style={{
        backgroundColor:bgColor,
        color:textColor
    }}>
        <div className="container">
            <div className="d-flex">
                    <Link to="/" href="/"><h1>{text}</h1></Link>

                    <Link to="/blog" href="/blog">Blog</Link>
                    <Link to="/about" href="/about">about</Link>
                </div>
        </div>
    </header>
  )
}

export default Header



//  const obj = {
//     a:"123",
//     b:"234",
//     c:"345"
//   }  

//   console.log(obj);
//   console.log(obj.b);

//   const {a,b,c} = obj;

//   console.log(a);
