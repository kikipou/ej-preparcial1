import { useState } from 'react'
import './App.css'
import CardList from './components/cardList';
import useSongs from './hooks/useSongs';

function App() {

  const [search, setSearch] = useState('');
  const {songs, error, loading} = useSongs('');
  const filteredSongs = songs.filter((song) => song.trackName.toLowerCase().includes(search.toLowerCase()));

  if(error) return <p>Error: {error}</p>
  if(loading) return <p>Loading... </p>

  return (
    <>
      <input 
      type="text" 
      placeholder='Search song'
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      />
      {search !== "" && <CardList songs={filteredSongs} />}
    </>
  )
}

export default App; 
