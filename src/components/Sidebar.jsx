export default function Sidebar({ active, setActive }) {
  const menu = ["Home", "Users", "Orders", "Settings"];

  return (
    <div className="w-60 bg-gray-900 text-white p-5 flex flex-col gap-2">
      
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      {menu.map((item) => (
        <div
          key={item}
          onClick={() => setActive(item)}
          className={`p-2 rounded cursor-pointer transition ${
            active === item
              ? "bg-gray-700 text-blue-400"
              : "hover:bg-gray-800"
          }`}
        >
          {item}
        </div>
      ))}

    </div>
  );
}