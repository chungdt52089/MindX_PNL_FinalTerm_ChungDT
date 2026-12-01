const TodoItem = ({ todo, showDelete, onToggle, onDelete }) => {
  return (
    <li className="flex items-center justify-between">
      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={!todo.active}
          onChange={() => onToggle(todo.id)}
          className="h-6 w-6 cursor-pointer accent-[#2F80ED]"
        />
        <span
          className={`text-lg font-medium text-[#333333] ${todo.active ? '' : 'line-through'}`}
        >
          {todo.title}
        </span>
      </label>

      {showDelete && (
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="material-icons-outlined mr-[12px] text-2xl text-[#BDBDBD] hover:text-[#EB5757]"
          title="Delete"
        >
          delete
        </button>
      )}
    </li>
  )
}

export default TodoItem
