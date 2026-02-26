import { useEffect, useState } from 'react'
import { supabase } from '../utils/supabase'
import { Navigate } from 'react-router-dom'

type Todo = {
  id: string
  title: string
}

function Page() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // 🔐 Get current session user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUserId(data.user?.id ?? null)
      setLoading(false)
    }

    getUser()
  }, [])

  // 📦 Fetch user-specific todos
  useEffect(() => {
    if (!userId) return

    const fetchTodos = async () => {
      const { data, error } = await supabase
        .from('todos')
        .select('id, title')
        .eq('user_id', userId)

      if (error) {
        console.error(error)
      } else {
        setTodos(data ?? [])
      }
    }

    fetchTodos()
  }, [userId])

  if (loading) return <p>Loading...</p>
  if (!userId) return <Navigate to="/login" />

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
}

export default Page
