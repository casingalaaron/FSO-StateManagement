import { useAnecdoteAction } from "../store"
const Note = ({note}) => {
    const { voteAnecdote, deleteAnecdote } = useAnecdoteAction()

    return(
        <div>
            <div key={note.id}>{note.content}</div>
            <div>
                has {note.votes}
                <button onClick={() => voteAnecdote(note.id)}>vote</button>
                {note.votes === 0 && <button onClick={() => deleteAnecdote(note.id)}>delete</button> }
            </div>
        </div>
    )
}
export default Note