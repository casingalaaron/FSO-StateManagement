
import { create } from 'zustand'
import { useShallow } from 'zustand/shallow'
import anecdoteService from './services/note'

const anecdotesAtStart = [
  'If it hurts, do it more often',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
]

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set, get) => ({
  anecdotes: anecdotesAtStart.map(asObject),
  filter: null,
  notification: null,
  actions: {
    voteAnecdote: async (id) => {
      const anecdote = get().anecdotes.find(a => a.id === id)
      const newAnecdote = await anecdoteService.update(
        id, { ...anecdote, votes: anecdote.votes + 1
      })
      set(state => ({
        anecdotes: state.anecdotes.map(a => a.id === id ? newAnecdote : a),
        notification: `you voted '${anecdote.content}'`,
      }))
      setTimeout(() => {
        set(() => ({notification: null}))
      },5000)
    },
    add: async(content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set(state => ({
        anecdotes: [...state.anecdotes, newAnecdote],
        notification: `You added '${newAnecdote.content}'`
      }))
      setTimeout(() => {
        set(() => ({notification: null}))
      }, 2500)
    },
    setFilter: value => set(() => ({filter: value})),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({anecdotes}))
    },
    deleteAnecdote : async (id) => {
      await anecdoteService.Delete(id)
      set(state => ({
        anecdotes: state.anecdotes.filter(
          a => a.id !== id
        )
      }))
    }
  },
}))

export const useAnecdotes = () => 
  useAnecdoteStore(
    useShallow(({anecdotes, filter}) => {
      if(filter){
        return anecdotes.filter(anecdote =>
           anecdote.content.toLowerCase().includes(filter.toLowerCase())
        )
      }
      return anecdotes
  }))
export const useNotification = () => useAnecdoteStore(state => state.notification)
export const useAnecdoteAction = () => useAnecdoteStore(state => state.actions)
