import React from 'react';
import UserList from '../components/UserList';

export default function ListPage() {
  return (
    <div>
      <h2 className="text-center mt-4">Registered Users</h2>
      <UserList />
    </div>
  );
}
