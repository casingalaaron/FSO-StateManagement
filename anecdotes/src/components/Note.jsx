import { useAnecdoteAction } from "../store"
const Note = ({note}) => {
    const { voteAnecdote } = useAnecdoteAction()
    
    const vote = (id) => {
        voteAnecdote(id)
        console.log("vote", id)
    }

    return(
        <div key={note.id}>
            <div>{note.content}</div>
            <div>
            has {note.votes}
            <button onClick={() => vote(note.id)}>vote</button>
            </div>
        </div>
    )
}
export default Note