
const Header = ({text="Review app",bgColor="#333333", textColor="#ffffff"}) => {
 
  return (
    <header style={{
        backgroundColor:bgColor,
        color:textColor
    }}>
        <div className="container">
            <div>
                <h1>{text}</h1>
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
