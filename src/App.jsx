import Sidebar from "./Sidebar";
import Customers from "./Customers";
import Products from "./Products";
import Orders from "./Orders";

function App() {
  return (
    <>
      <Sidebar />
      <main className="p-10 ml-72 flex flex-col gap-20">
        <Customers />
        <Products />
        <Orders />
      </main>
    </>
  );
}

export default App;
