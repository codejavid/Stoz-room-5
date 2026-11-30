import { useState } from "react";
import Header from "./components/Header";
import FeedbackList from "./components/FeedbackList";
import FeedbackForm from "./components/FeedbackForm";
import Card from "./components/sharder/Card";


const App = () => {


  // const [name, setName] = useState("Jagan");

  // const changeName = () => {

  //   setName("Javid");
  // }

  const [feedback, setFeedback]= useState([
    {
      id:1,
      text:"This is a sample text 1",
    },
    {
      id:2,
      text:"This is a sample text 2",
    },
    {
      id:3,
      text:"This is a sample text 3",
    }
  ]);

  const addFeedback = (newFeedback) => {
    // console.log(newFeedback);
    setFeedback([newFeedback, ...feedback]);
  }



  const deleteFeedback = (id) => {
    // setFeedback(feed)

    setFeedback(feedback.filter(item => item.id !== id));
  }


  return (
    <div>
      <Header/>

      <div className="container">
          <FeedbackForm handleAdd={addFeedback}/>
          <FeedbackList feedback={feedback} deleteItem={deleteFeedback}/>
      </div>      
    </div>
  )
}

export default App



