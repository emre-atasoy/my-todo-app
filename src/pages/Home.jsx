import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

function Home() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#eaac8b]">
      {" "}
      <header className="absolute top-4 right-4 text-[#355070] font-bold bg-[#eaac8b]">
        {" "}
        {format(now, "dd/MMMM/yyyy HH:mm:ss")}{" "}
      </header>{" "}
      <div className="text-[60px] bold font-[Exo_2] text-center block text-9xl text-[#355070] ">
        {" "}
        Welcome ToDo <br />{" "}
      </div>{" "}
      <button
        onClick={() => navigate("/app")}
        className="font-[Exo_2] border mt-8 px-6 py-3 rounded-full bg-[#B56576] hover:bg-[#e56b6f] cursor-pointer text-[#355070] bold "
      >
        {" "}
        Go ToDo{" "}
      </button>{" "}
    </div>
  );
}
export default Home;
