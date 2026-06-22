import { useEffect, useState } from "react"
import API from "../services/api"
import UserTable from "../components/UserTable"

function Dashboard(){

    const [users,setUsers] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState('')
    const [search,setSearch] = useState('')
    const [sortField,setSortField] = useState('')
    const [sortOrder,setSortOrder] = useState('asc')


    const fetchUsers = async ()=>{
try {
    setLoading(true)
    const response = await API.get('/users')
    const originalUsers = response.data;

      let expandedUsers = [];

      for (let i = 0; i < 5; i++) {
        const newUsers = originalUsers.map((user, index) => ({
          ...user,
          id: i * originalUsers.length + index + 1,
        }))

        expandedUsers.push(...newUsers);
      }

      setUsers(expandedUsers)
} catch (error) {
    setError("Failed to fetch data")
}finally{
    setLoading(false)
}
    }

useEffect(()=>{
    fetchUsers()
},[])

if (loading) return <h2>Loading...</h2>
if(error) return <h2>{error}</h2>


    return ( 

        <>
        <h1>User Management Dashboard</h1>
        
        <input type="text" placeholder="Search by Name or email" value={search} onChange={(e)=>setSearch(e.target.value)}/>

        <select value={sortField} onChange={(e)=>setSortField(e.target.value00)}>
            <option value="">Sort by</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
        </select>

        <select name="" id="" value={sortOrder} onChange={(e)=>setSortOrder(e.target.value)}>  
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
        </select>
         <UserTable users={users}/>
        </>
    )
}

export default Dashboard