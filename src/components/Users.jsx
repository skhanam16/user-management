import { useContext } from 'react';
import User from './User';
import { UserContext } from '../context/UserContext';

const Users = ({handleDeleteUser}) => {
    const {users, setUsers} = useContext(UserContext);
    // console.log(users);
  return (
    <div className='users'>
        {users.map((user) => <User key={user.id} user={user} />)}
       
    </div>
  )
}
export default Users