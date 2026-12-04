
import Header from "./components/Header";
import FeedbackList from "./components/FeedbackList";
import FeedbackForm from "./components/FeedbackForm";
import { Routes, Route } from "react-router-dom";
import Blog from "./pages/Blog"
import About from "./pages/About"

const App = () => {

  return (
    <div>
      <Header/>

      <div className="container">

         <Routes>
            <Route path="/" element={
              <>
               <FeedbackForm/>
               <FeedbackList/>
              </>
            }/>
            <Route path="/blog" element={
               <Blog/>
            }/>
            <Route path="/about" element={
               <About/>
            }/>
         </Routes>
      </div>      
    </div>
  )
}

export default App



