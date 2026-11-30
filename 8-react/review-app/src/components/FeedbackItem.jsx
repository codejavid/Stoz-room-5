import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Card from "./sharder/Card";


const FeedbackItem = ({item, deleteItem}) => {

    
  return (
       <Card>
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
       </Card>
  )
}

export default FeedbackItem
