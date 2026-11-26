import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const FeedbackItem = ({item, deleteItem}) => {

    
  return (
       <div className="card">
         <div className="card-wrapper">
          <h4>{item.text}</h4>

          <div>

            <div className="edit">
                <FaEdit onClick={() => console.log("Edit")}/>
            </div>

            <div className="delete">
                <MdDelete onClick={() => deleteItem(item.id)}/>
            </div>

          </div>
       </div>
       </div>
  )
}

export default FeedbackItem
