import { useState } from "react";
import { useDirectory } from "../features/directory/hooks/useDirectory";

export default function Users() {
  const { users, isLoading, error } = useDirectory();
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const filteredUsers = users.filter(
    (user) =>
      user.displayName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
  );

  if (isLoading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Users</h2>

        <p className="text-sm text-slate-500">
          View users within your organization.
        </p>
      </div>

      <input
        type="search"
        aria-label="Search users"
        placeholder="Search by name or email..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full max-w-sm rounded-lg border
                   border-slate-300 px-4 py-2"
      />

      <div className="overflow-x-auto rounded-xl border
                      border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th scope="col" className="p-4">Name</th>
              <th scope="col" className="p-4">Email</th>
              <th scope="col" className="p-4">User ID</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td className="p-4 font-medium">
                  {user.displayName}
                </td>

                <td className="p-4 text-slate-600">
                  {user.email}
                </td>

                <td className="p-4 text-slate-500">
                  {user.id}
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="p-8 text-center text-slate-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}