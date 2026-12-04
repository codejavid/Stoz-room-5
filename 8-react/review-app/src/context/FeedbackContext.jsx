import { createContext, useEffect, useState } from "react";
import axios from 'axios';

const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {


  const [feedback, setFeedback] = useState([
    // {
    //   id: 1,
    //   text: "This is a sample text from context 1",
    // },
    // {
    //   id: 2,
    //   text: "This is a sample from context text 2",
    // },
    // {
    //   id: 3,
    //   text: "This is a sample from context text 3",
    // },
  ]);

  const [feedbackEdit, setFeedbackEdit] = useState({
    item:{},
    edit:false
  });

  useEffect(() => {
    console.log("Started");
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {

    try{

      const response = await axios.get("https://6b1186a61d9340df4e970441.mockapi.io/api/v1/todo");

      setFeedback(response.data)
      
    }catch(error){
      console.log(error);
    }

  }

  // 1 state

  const addFeedback = async (newFeedback) => {
    // console.log(newFeedback);

    try{

        const response = await axios.post("https://6b1186a61d9340df4e970441.mockapi.io/api/v1/todo",newFeedback,{
          headers:{
            "Content-Type":"application/json"
          }
        })

        setFeedback([response.data, ...feedback]);

    }catch(error){
        console.log(error)
    }
    
  }


  const deleteFeedback = async(id) => {
      console.log(id);

      try{

        await axios.delete(`https://6b1186a61d9340df4e970441.mockapi.io/api/v1/todo/${id}`)

        setFeedback(feedback.filter(item => item.id !== id));

    }catch(error){
        console.log(error)
    }
     
  }

  const updateFeedback = async(id, updItem) => {

       try{

          const response = await axios.put(`https://6b1186a61d9340df4e970441.mockapi.io/api/v1/todo/${id}`,updItem,{
            headers:{
              "Content-Type":"application/json"
            }
          })

        setFeedback(
          feedback.map((item) => (item.id === id ? { ...item,  ...response.data} : item))
        );

        }catch(error){
            console.log(error)
        }

     

      // Exit edit mode after saving
      setFeedbackEdit({
        item: {},
        edit: false,
      });
    };

  const editFeedback = (item) => {
    setFeedbackEdit({
      item:item,
      edit:true
    })
  }



  return (
    <FeedbackContext.Provider value={{
        feedback,
        feedbackEdit,
        addFeedback,
        updateFeedback,
        editFeedback,
        deleteFeedback
    }}>
        {children}
    </FeedbackContext.Provider>
  );
};


export default FeedbackContext;