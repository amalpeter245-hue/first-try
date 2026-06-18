import React from 'react';

const Table = () => {
  const users = [
    { id: 1, name: 'John', email: 'john@gmail.com' },
    { id: 2, name: 'Alice', email: 'alice@gmail.com' },
    { id: 3, name: 'Bob', email: 'bob@gmail.com' },
  ];

  return (
    <div className="p-5">
      <table className="w-full border-collapse border border-gray-400">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Sl No</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border p-2">{user.id}</td>
              <td className="border p-2">{user.name}</td>
              <td className="border p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;