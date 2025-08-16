import { useForm } from "react-hook-form";

function TodoForm({ addTodo }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log("Formdan gelen veri:", data);
    addTodo(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="text-[#355070] font-[Exo_2] mt-[150px] p-5 grid leading-relaxed space-y-4 border border-3 text-center rounded-xl bg-[#FCF0CC]"
    >
      <div>
        <label style={{ fontWeight: "bold" }} htmlFor="task">
          Görev
        </label>
        <input
          id="gorev"
          placeholder="Yapılacak işini yaz..."
          {...register("gorev", { required: true })}
        />
      </div>

      <div>
        <label style={{ fontWeight: "bold" }} htmlFor="difficulty">
          Zorluk Seviyesi
        </label>
        <select id="zorluk" {...register("zorluk")}>
          <option>Kolay</option>
          <option>Eh,işte</option>
          <option>Zor!!</option>
        </select>
      </div>

      <div>
        <label style={{ fontWeight: "bold" }} htmlFor="aciklama">
          Açıklama
        </label>
        <textarea
          id="desc"
          placeholder="Açıklama yazabilirsin..."
          {...register("aciklama")}
        />
      </div>

      <div>
        <input type="checkbox" id="confirm" {...register("onay")} />
        <label htmlFor="onay">Yapıcam, onaylıyorum</label>
      </div>
      <div>
        <label style={{ fontWeight: "bold" }} htmlFor="date">
          Bitiş Tarihi
        </label>
        <input
          type="date"
          id="tarih"
          min={new Date().toISOString().split("T")[0]}
          {...register("tarih")}
        />
      </div>
      <button
        type="submit"
        className="border rounded-full bg-[#B56576] hover:bg-[#e56b6f] text-[#355070]"
      >
        Lets ToDo
      </button>
    </form>
  );
}

export default TodoForm;
