import { useState } from 'react'
import Header from './components/Header'
import TabBar from './components/TabBar'
import AddForm from './components/AddForm'
import TodoList from './components/TodoList'
import DeleteAllButton from './components/DeleteAllButton'
import initialTodos from './data/initialTodos'

function App() {
  // Dữ liệu task — phần 3, 4, 5 sẽ dùng thêm setTodos
  const [todos] = useState(initialTodos)

  // Tab đang chọn: 'all' | 'active' | 'completed'
  const [tab, setTab] = useState('all')

  return (
    <div className="mx-auto w-full max-w-[608px] pb-10">
      <Header />
      <TabBar tab={tab} onChange={setTab} />

      {tab !== 'completed' && <AddForm />}

      <div className={tab === 'completed' ? 'mt-5' : 'mt-8'}>
        <TodoList
          todos={todos}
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
