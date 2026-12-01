const AddForm = () => {
  return (
    <form className="mt-[19px] flex gap-[25px]">
      <input
        type="text"
        placeholder="add details"
        className="h-14 flex-1 rounded-xl border border-[#BDBDBD] px-3 text-sm text-[#333333] outline-none placeholder:text-[#828282] focus:border-[#2F80ED]"
      />
      <button
        type="submit"
        className="h-14 w-[109px] rounded-xl bg-[#2F80ED] text-sm font-semibold text-white shadow-[0_2px_6px_rgba(127,177,243,0.4)]"
      >
        Add
      </button>
    </form>
  )
}

export default AddForm
