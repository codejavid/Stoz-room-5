import { useEffect, useState } from "react";
import Header from "./components/Header";
import FeedbackList from "./components/FeedbackList";
import FeedbackForm from "./components/FeedbackForm";


const App = () => {

  // const [count, setCount] = useState(1);

  // useEffect(() => {
  //   console.log("Hello");
  // }, [count]);

  return (
    <div>
      <Header/>

      <div className="container">

           <button onClick={() => setCount(count + 1)}>Click</button>
          <FeedbackForm/>
          <FeedbackList/>
      </div>      
    </div>
  )
}

export default App



