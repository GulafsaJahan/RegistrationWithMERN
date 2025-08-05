import React, { useEffect, useState } from 'react';
import { fetchUsers } from '../api/userApi';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const per = 5;

  useEffect(() => {
    fetchUsers(filter, page, per).then(res => {
      console.log("Fetched users:", res.data);
      setUsers(res.data.users);
      setTotal(res.data.total);
    });
  }, [filter, page]);

  const totalPages = Math.ceil(total / per);

  return (
    <div className="container mt-4">
      <input
        type="text"
        placeholder="Search by name"
        value={filter}
        onChange={e => {
          setPage(1);
          setFilter(e.target.value);
        }}
        className="form-control mb-3"
      />

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>City</th>
            <th>Hobbies</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center">No users found</td>
            </tr>
          )}
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.gender}</td>
              <td>{u.dob}</td>
              <td>{u.state}</td>
              <td>{u.city}</td>
              <td>{(u.hobbies || []).join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <nav>
        <ul className="pagination justify-content-center">
          <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
          </li>
          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${page === i + 1 ? 'active' : ''}`}
            >
              <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
            </li>
          ))}
          <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
