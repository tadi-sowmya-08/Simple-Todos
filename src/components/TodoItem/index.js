// Write your code here
import {Component} from 'react'

import './index.css'

class TodoItem extends Component {
  render() {
    const {details, deleteUser} = this.props
    const {id, title} = details

    const onDelete = () => {
      deleteUser(id)
    }
    return (
      <li className="TodoItem">
        <p>{title}</p>
        <div>
          <button onClick={onDelete}>Delete</button>
        </div>
      </li>
    )
  }
}
export default TodoItem
