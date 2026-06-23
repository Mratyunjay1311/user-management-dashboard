import "../styles/dashboard.css"

import { useEffect, useState } from "react"
import API from "../services/api"
import UserTable from "../components/UserTable"
import { Link } from "react-router-dom"

function Dashboard(){

    const [users,setUsers] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState('')
    const [search,setSearch] = useState('')
    const [sortField,setSortField] = useState('')
    const [sortOrder,setSortOrder] = useState('asc')
    const [currentPage,setCurrentPage] = useState(1)
    const [limit,setLimit] = useState(10)

    const [showFilters, setShowFilters] = useState(false)

const [filters, setFilters] = useState({
  firstName: "",
  lastName: "",
  email: "",
  department: "",
})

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
} catch (err) {
    setError("Failed to fetch data")
}finally{
    setLoading(false)
}
    }

useEffect(()=>{
    fetchUsers()
},[])

let filteredUsers = [...users]

filteredUsers = filteredUsers.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()) ||

  user.email.toLowerCase().includes(search.toLowerCase())
)

const departments = [
  "IT",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
];

filteredUsers = filteredUsers.filter(
  (user) => {
    const names = user.name.split(" ");

    const firstName = names[0];

    const lastName =
      names.slice(1).join(" ");

    const department =
      departments[
        user.id %
        departments.length
      ];

    return (
      firstName
        .toLowerCase()
        .includes(
          filters.firstName.toLowerCase()
        ) &&

      lastName
        .toLowerCase()
        .includes(
          filters.lastName.toLowerCase()
        ) &&

      user.email
        .toLowerCase()
        .includes(
          filters.email.toLowerCase()
        ) &&

      (filters.department === "" ||
        department ===
          filters.department)
    );
  }
)


if(sortField === 'name'){
    filteredUsers.sort((a,b)=>{
        return sortOrder === "asc"
  ? a.name.localeCompare(b.name)
  : b.name.localeCompare(a.name);
    })
}

if(sortField === 'email'){
    filteredUsers.sort((a,b)=>{
        return sortOrder === "asc"
  ? a.email.localeCompare(b.email)
  : b.email.localeCompare(a.email);
    })
}

const totalPages = Math.ceil(filteredUsers.length/limit)

const startIndex = (currentPage - 1) * limit
const endIndex = startIndex + limit

const currentUsers = filteredUsers.slice(startIndex,endIndex)

if (loading) return <h2>Loading...</h2>
if(error) return <h2>{error}</h2>

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return

  try {
    await API.delete(`/users/${id}`)

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== id)
    );

    alert("User deleted successfully")
  } catch (error) {
    console.log(error)

    alert("Failed to delete user")
  }
}

    return ( 

        <>
        <h1>User Management Dashboard</h1>
        
        <input type="text" placeholder="Search by Name or email" value={search} onChange={(e)=>{setSearch(e.target.value) 
            setCurrentPage(1)}}/>

            <div>
                <Link to='/add-user'>
                <button>Add</button>
                </Link>

                <button
    onClick={() =>
      setShowFilters(!showFilters)
    }
  >
    Filters
  </button>
            </div>

           {
  showFilters && (
    <div className="modal-overlay">
      <div className="filter-modal">

        <h2>Filters</h2>

        <input
          type="text"
          placeholder="First Name"
          value={filters.firstName}
          onChange={(e) =>
            setFilters({
              ...filters,
              firstName: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Last Name"
          value={filters.lastName}
          onChange={(e) =>
            setFilters({
              ...filters,
              lastName: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Email"
          value={filters.email}
          onChange={(e) =>
            setFilters({
              ...filters,
              email: e.target.value,
            })
          }
        />

        <select
          value={filters.department}
          onChange={(e) =>
            setFilters({
              ...filters,
              department: e.target.value,
            })
          }
        >
          <option value="">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>

        <div className="modal-buttons">
          <button
            onClick={() =>
              setFilters({
                firstName: "",
                lastName: "",
                email: "",
                department: "",
              })
            }
          >
            Reset
          </button>

          <button
            onClick={() =>
              setShowFilters(false)
            }
          >
            Close
          </button>
        </div>

      </div>
    </div>
  )
}

        <select value={sortField} 
        onChange={(e)=>{
        {setSortField(e.target.value)            
        setCurrentPage(1)} setCurrentPage(1)}}>
            <option value="">Sort by</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
        </select>

        <select name="" id="" value={sortOrder} onChange={(e)=>{setSortOrder(e.target.value) 
            setCurrentPage(1)}}>  
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
        </select>

        <select name="" id="" value={limit} 
        onChange={(e)=>{
         {setLimit(Number(e.target.value)) 
         setCurrentPage(1)} setCurrentPage(1)}}>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
        </select>
      <div className="table-container">
        {currentUsers.length === 0 ? (
   <h3>No Users Found</h3>
) : (
           <UserTable users={currentUsers} onDelete={handleDelete}/>
           )}
      </div>

         <div>
            <button disabled={currentPage === 1} onClick={()=>setCurrentPage((prev)=>prev-1)}>
                Previous
            </button>

  <span>
    Page {currentPage} of {totalPages}
  </span>


<button disabled={currentPage === totalPages} onClick={()=>setCurrentPage((prev)=>prev+1)}>
                Next
            </button>
            
         </div>
        </>
    )
}

export default Dashboard