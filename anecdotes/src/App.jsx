import NoteList from "./components/NoteList"
import NoteForm from "./components/NoteForm"
import TextFilter from "./components/TextFilter"
import Notification from "./components/Notification"
import { useEffect } from 'react'
import { useAnecdoteAction, useNotification } from "./store"

const App = () => {
  const { initialize } = useAnecdoteAction()
  const notification = useNotification()

  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <div>
      <Notification text={notification}/>
      <TextFilter />
      <h2>Anecdotes</h2>
      <NoteList/>
      <NoteForm />
    </div>
  )
}

export default App
