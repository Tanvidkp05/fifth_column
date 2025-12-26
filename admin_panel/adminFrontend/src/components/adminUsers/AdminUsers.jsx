import React, { useState } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import '../../assets/css/AdminUsers.css'; 
import AddAdmin from './AddAdmin';

const initialUsers = [
  {
    id: 1,
    firstName: 'admin',
    lastName: 'admin',
    email: 'admin@gmail.com',
    image: null,
    status: 'Active',
  },
  {
    id: 2,
    firstName: 'abc',
    lastName: 'asdf',
    email: 'as@gmail.com',
    image: null,
    status: 'Active',
  }
];

const AdminUsers = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    image: null,
    status: true,
  });

  const handleSearch = (e) => setSearch(e.target.value);

  const handleAddClick = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const handleEdit = (id) => alert(`Edit user with id ${id}`);
  const handleRemove = (id) => setUsers(users.filter((u) => u.id !== id));

  const filteredUsers = users.filter(
    (user) =>
      user.firstName.toLowerCase().includes(search.toLowerCase()) ||
      user.lastName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-users-page d-flex">
      <div className="admin-users-content flex-grow-1 p-4">
        <h2>Admin Users</h2>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <button className="btn btn-success" onClick={handleAddClick}>
            + Add
          </button>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={handleSearch}
            className="form-control w-25"
          />
        </div>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Image</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className=''>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>
                    {user.image ? (
                      <img src={URL.createObjectURL(user.image)} alt="user" width={50} />
                    ) : (
                      'No Image'
                    )}
                  </td>
                  <td>{user.status}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => handleEdit(user.id)}
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemove(user.id)}
                    >
                      <FaTrash /> Remove
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {showModal && (
          <AddAdmin onClose={handleCloseModal} />
        )}
      </div>
    </div>
  );
};

export default AdminUsers;