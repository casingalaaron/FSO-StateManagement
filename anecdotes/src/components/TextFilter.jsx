import { useAnecdoteAction } from "../store"
const TextFilter = () => {
    const { setFilter } = useAnecdoteAction()

    return(
        <div>
            filter 
            <input 
            type="text"
            data-testid="filter" 
            onChange={(e) => setFilter(e.target.value)}/>
        </div>
    )
}
export default TextFilter