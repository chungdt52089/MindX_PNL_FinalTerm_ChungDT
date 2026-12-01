const DeleteAllButton = ({ onClick, disabled }) => {
  return (
    <div className="mt-[33px] flex justify-end">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="flex h-10 w-[124px] items-center justify-center gap-1 rounded-[4px] bg-[#EB5757] text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="material-icons-outlined text-[12px]">delete</span>
        delete all
      </button>
    </div>
  )
}

export default DeleteAllButton
