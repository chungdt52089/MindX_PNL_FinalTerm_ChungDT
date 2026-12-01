import TodoItem from './TodoItem'

const TodoList = ({ todos, showDelete, onToggle, onDelete }) => {
  return (
    <ul className="flex flex-col gap-[25px]">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          showDelete={showDelete}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
