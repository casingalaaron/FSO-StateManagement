import { useAnecdoteAction } from '../store'

const NoteForm = () => {

    const {add} = useAnecdoteAction()

    const addNotes = (e) => {
        e.preventDefault()
        const content = e.target.anecdote.value
        add(content)
        e.target.reset()
    }
    
    return(
        <div>
            <h2>create new</h2>
            <form onSubmit={addNotes}>
                <div>
                    <input data-testid="new" name="anecdote"/>
                </div>
                <button>create</button>
            </form>
        </div>
    )
}
export default NoteForm