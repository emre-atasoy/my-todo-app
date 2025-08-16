import { differenceInCalendarDays } from "date-fns";
function AddedTodo({ todos }) {
  const calculateDaysLeft = (date) => {
    if (!date) return "-";
    const today = new Date();
    const target = new Date(date);
    return differenceInCalendarDays(target, today);
  };

  return (
    <div className=" w-full max-w-md mt-2 p-4 bg-[#FCF0CC] rounded-xl border">
      <h2 className="text-xl font-bold mb-4 text-[#355070]">Görevler</h2>
      {todos.length === 0 ? (
        <p>Eklenmiş ToDo yok..</p>
      ) : (
        todos.map((todo, index) => (
          <div
            key={index}
            className="p-2 mb-2 border rounded bg-[#B56576] text-[#FCF0CC]"
          >
            <h2 className="font-bold">{todo.gorev}</h2>
            <p>Zorluk: {todo.zorluk}</p>
            <p>Açıklama: {todo.aciklama}</p>
            <p>Kalan gün: {calculateDaysLeft(todo.tarih)}</p>
          </div>
        ))
      )}
    </div>
  );
}
export default AddedTodo;
