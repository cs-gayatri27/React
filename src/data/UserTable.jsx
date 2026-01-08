import React from "react";

const users = [
  { id: 1, name: "Rabin Shrestha", email: "rabin@example.com", role: "admin", isActive: true, skills: ["JavaScript", "Flutter", "MongoDB"] },
  { id: 2, name: "Aarav Sharma", email: "aarav.sharma@example.com", role: "user", isActive: true, skills: ["React", "Node.js"] },
  { id: 3, name: "Anita Rai", email: "anita.rai@example.com", role: "editor", isActive: false, skills: ["Content Writing", "SEO", "Editing"] }
];

export default function UserTable() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">User List</h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Active</th>
              <th className="p-3">Skills</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-t">
                <td className="p-3">{user.id}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3">
                  {user.isActive ? (
                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-sm">Active</span>
                  ) : (
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm">Inactive</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, i) => (
                      <span key={i} className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
