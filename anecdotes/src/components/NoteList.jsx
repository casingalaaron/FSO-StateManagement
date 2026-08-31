import { useAnecdotes } from '../store'
import Note from './Note'
const NoteList = () => {

    const anecdotes = useAnecdotes()
    const sortedAnecdotes = [...anecdotes].sort((a,b) => b.votes - a.votes)

    return(
        <div>
            {sortedAnecdotes.map(anecdote => 
                <Note key ={anecdote.id} note={anecdote}/>
            )}
        </div>
    )
}
export default NoteList