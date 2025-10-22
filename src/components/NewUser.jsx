import { useState, useContext } from "react"
import { UserContext } from "../context/UserContext";


const NewUser = () => {
     const {setUsers} = useContext(UserContext);
    const [userName, setUserName] = useState("");
    const handleChange = (e) =>{
        // console.log(e.target.value);
        setUserName(e.target.value);
    }
    const handleSubmit = (e) =>{
        e.preventDefault();
        const newUser = {
            id: new Date().getTime().toString(), 
            name: userName
        }

        // console.log(newUser);
         setUsers((prevUsers) => [...prevUsers, newUser]);

    }
  return (
    <div>
        <h2>User registration</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor="userName">User Name: </label>
            <input type="text" value={userName} name="userName" onChange={handleChange}/>
            <div>
                <button type="submit" className="button btn">Add user</button>
            </div>
        </form>

    </div>
  )
}
export default NewUser