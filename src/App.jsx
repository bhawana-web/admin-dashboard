import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Card from "./components/Card";

const initialUsers = [
  { id: 1, name: "Aman", email: "aman@gmail.com", role: "Admin" },
  { id: 2, name: "Neha", email: "neha@gmail.com", role: "User" },
  { id: 3, name: "Ravi", email: "ravi@gmail.com", role: "Editor" }
];

function App() {
  const [active, setActive] = useState("Home");

  // 👉 LOCALSTORAGE LOAD
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [search, setSearch] = useState("");

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: ""
  });

  const [editUser, setEditUser] = useState(null);

  // 👉 SAVE TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // 👉 Fill form when editing
  useEffect(() => {
    if (editUser) {
      setNewUser({
        name: editUser.name,
        email: editUser.email,
        role: editUser.role
      });
    }
  }, [editUser]);

  // 👉 ADD OR UPDATE USER
  const addOrUpdateUser = () => {
    if (!newUser.name || !newUser.email || !newUser.role) return;

    if (editUser) {
      // UPDATE
      setUsers(
        users.map((u) =>
          u.id === editUser.id ? { ...u, ...newUser } : u
        )
      );
      setEditUser(null);
    } else {
      // ADD
      const user = {
        id: Date.now(),
        ...newUser
      };
      setUsers([...users, user]);
    }

    setNewUser({ name: "", email: "", role: "" });
  };

  // 👉 DELETE USER
  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar active={active} setActive={setActive} />

      {/* Main Content */}
      <div className="flex-1 p-6">

        <h1 className="text-3xl font-bold mb-5">
          {active} Page 🚀
        </h1>

        {/* HOME */}
        {active === "Home" && (
          <div className="grid grid-cols-3 gap-5">

            <Card title="Users" value={users.length} />
            <Card title="Revenue" value="₹45,000" />
            <Card title="Orders" value="320" />

          </div>
        )}

        {/* USERS PAGE */}
        {active === "Users" && (
          <>
            {/* FORM */}
            <div className="bg-white p-4 rounded shadow mb-4">

              <input
                className="border p-2 mr-2"
                placeholder="Name"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({ ...newUser, name: e.target.value })
                }
              />

              <input
                className="border p-2 mr-2"
                placeholder="Email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
              />

              <input
                className="border p-2 mr-2"
                placeholder="Role"
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value })
                }
              />

              <button
                onClick={addOrUpdateUser}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                {editUser ? "Update User" : "Add User"}
              </button>

            </div>

            {/* SEARCH */}
            <input
              className="border p-2 w-72 mb-4"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* TABLE */}
            <table className="w-full bg-white shadow rounded overflow-hidden">

              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>

                {users
                  .filter(user =>
                    user.name.toLowerCase().includes(search.toLowerCase())
                  )
                  .map(user => (
                    <tr key={user.id} className="text-center border-t">

                      <td className="p-3">{user.id}</td>
                      <td className="p-3">{user.name}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">{user.role}</td>

                      <td className="p-3">

                        <button
                          onClick={() => setEditUser(user)}
                          className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteUser(user.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>
                  ))}

              </tbody>

            </table>
          </>
        )}

      </div>
    </div>
  );
}

export default App;