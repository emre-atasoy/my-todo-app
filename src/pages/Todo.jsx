import { useNavigate } from "react-router-dom";
import TodoForm from "./TodoForm";
import AddedTodo from "./AddedTodo";
import { useLocalStorage } from "./LocalStroage";

function Todo() {
  const navigate = useNavigate();
  const [todos, setTodos] = useLocalStorage("todos", []);
  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
    console.log("Güncel Todolar:", [...todos, newTodo]);
  };

  return (
    <div className="flex flex-col items-center h-screen bg-[#EAAC8B]">
      <header className="w-full font-[Exo_2] text-center text-4xl text-[#355070] bg-[#EAAC8B] px-4 py-3">
        ToDo
      </header>
      <button
        className="font-[Exo_2] border mt-8 px-6 py-3 rounded-full bg-[#B56576] hover:bg-[#e56b6f] cursor-pointer text-[#355070] bold"
        onClick={() => navigate("/")}
      >
        Anasayfa
      </button>
      <TodoForm addTodo={addTodo} />
      <br />
      <br />
      <AddedTodo todos={todos} />
    </div>
  );
}
export default Todo;
