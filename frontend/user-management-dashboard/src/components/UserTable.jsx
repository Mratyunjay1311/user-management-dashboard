import { Link } from "react-router-dom"



function UserTable({users,onDelete}){
      const departments = [
    "IT",
    "HR",
    "Finance",
    "Marketing",
    "Sales",
  ]
    return(
        <>
        <h1>User Table</h1>
<table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

    {users.map((user)=>{
        const names = user.name.split(' ')
        const firstName = names[0]
        const lastName = names.slice(1).join(' ')
        const dept = departments[user.id % departments.length]

           return(
        <tr key={user.id}>
            <td>{user.id}</td>
            <td>{firstName}</td>
            <td>{lastName}</td>
            <td>{user.email}</td>
            <td>{dept}</td>
            <td>
                <Link to={`/edit/${user.id}`}>
                <button>Edit</button>
                </Link>
                <button onClick={()=>onDelete(user.id)}>Delete</button>
            </td>
        </tr>
     )

     })}

  
          </tbody>
    </table>

        </>
    )
}

export default UserTable