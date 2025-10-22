import { useState } from 'react'
import Users from './components/Users'
import NewUser from './components/NewUser';
import { UserContext } from './context/UserContext';
import './App.css'

function App() {

  const [users, setUsers] = useState([
    {id: 1, name: "Anisul"},
    {id: 2, name: "Peter"}]);

    // const handleDeleteUser = (id) => {
    // const filteredUser = users.filter((user) => {
    //        return user.id !==id;
    // });
    // setUsers(filteredUser);
    // }

    // const handleNewUser = (newUser) =>{
    //   setUsers((prevUsers) => [...prevUsers, newUser]);

    // }

  return (
    <>
     <h3>User Management</h3>
     <UserContext.Provider value={{users, setUsers}}>
        <h4><NewUser /></h4>
        <Users />
     </UserContext.Provider>
   
    </>
  )
}

export default App
