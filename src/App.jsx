import { useState } from 'react'
import Header from './components/Header'
import TabBar from './components/TabBar'
import AddForm from './components/AddForm'
import TodoList from './components/TodoList'
import DeleteAllButton from './components/DeleteAllButton'
import initialTodos from './data/initialTodos'

function App() {
  // Dữ liệu task — nguồn dữ liệu duy nhất của app
  const [todos, setTodos] = useState(initialTodos)

  // Tab đang chọn: 'all' | 'active' | 'completed'
  const [tab, setTab] = useState('all')

  // Danh sách hiển thị được tính ra từ todos + tab (không lưu thêm state)
  const visibleTodos = todos.filter((todo) => {
    if (tab === 'active') return todo.active
    if (tab === 'completed') return !todo.active
    return true // tab 'all'
  })

  // Thêm task mới, mặc định active: true (tạo mảng mới, không push vào mảng cũ)
  const addTodo = (title) => {
    const newTodo = { id: Date.now(), title, active: true }
    setTodos((prev) => [...prev, newTodo])
  }

  return (
    <div className="mx-auto w-full max-w-[608px] pb-10">
      <Header />
      <TabBar tab={tab} onChange={setTab} />

      {tab !== 'completed' && <AddForm onAdd={addTodo} />}

      <div className={tab === 'completed' ? 'mt-5' : 'mt-8'}>
        <TodoList
          todos={visibleTodos}
          showDelete={tab === 'completed'}
          onToggle={() => {}}
          onDelete={() => {}}
        />
      </div>

      {tab === 'completed' && <DeleteAllButton onClick={() => {}} />}
    </div>
  )
}

export default App
