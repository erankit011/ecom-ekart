import { Outlet } from "react-router-dom";
import HomeSidebar from "../components/HomeSidebar";

const Home = () => {
  return (
    <div className="flex h-screen bg-gradient-to-br from-black to-slate-900 text-white">
      <HomeSidebar />
      <div className="flex-1 flex flex-col">
        <main className="p-6 h-[80%] flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Home;
