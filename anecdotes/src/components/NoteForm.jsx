import { useAnecdoteAction } from '../store'

const NoteForm = () => {
    const {add} = useAnecdoteAction()

    const addNotes = (e) => {
        e.preventDefault()
        const note = {
        content: e.target.note.value,
        votes: 0,
        }
        add(note)
        e.target.reset()
    }
    
    return(
        <div>
            <h2>create new</h2>
            <form onSubmit={addNotes}>
                <div>
                    <input data-testid="new" name="note"/>
                </div>
                <button>create</button>
            </form>
        </div>
    )
}
export default NoteForm