import FeedbackItem from "../components/FeedbackItem"

const FeedbackList = ({feedback, deleteItem}) => {


  if(feedback.length === 0) return <h3>There is no items</h3>

  return (
    <div>
          {feedback.map((item) => (
            <FeedbackItem key={item.id} item={item} deleteItem={deleteItem}/>
          ))}
    </div>
  )
}

export default FeedbackList
