import { useContext } from 'react';
import { UserContext } from '../context/UserContext';


const User = ({user}) => {
const {users, setUsers} = useContext(UserContext);
    const {id, name} = user;
    
    const handleDelete = (id) =>{
         const filteredUser = users.filter((user) => {
           return user.id !==id;
    });
    setUsers(filteredUser);

    }
  return (
    <div className="user">
         <h4>{id}</h4>
        <h3>{name}</h3>
        <button type="button" className="btn" onClick={() => handleDelete(id)}>Delete User</button>
    </div>
  )
}
export default User