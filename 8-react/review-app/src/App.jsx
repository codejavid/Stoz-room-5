import { useState } from "react";
import Header from "./components/Header";
import FeedbackList from "./components/FeedbackList";
import FeedbackForm from "./components/FeedbackForm";


const App = () => {

  return (
    <div>
      <Header/>

      <div className="container">
          <FeedbackForm/>
          <FeedbackList/>
      </div>      
    </div>
  )
}

export default App



