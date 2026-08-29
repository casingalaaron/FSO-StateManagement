import NoteList from "./components/NoteList"
import NoteForm from "./components/NoteForm"

const App = () => {

  return (
    <div>
      <h2>Anecdotes</h2>
      <NoteList />
      <NoteForm />
    </div>
  )
}

export default App
