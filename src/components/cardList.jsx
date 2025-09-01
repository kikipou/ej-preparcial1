import CardSong from "./cardSong";

const CardList = ({ songs }) => {
    return (
        <>
            {songs.map((song) => 
            <CardSong key={song.trackId} song={song}/>)}
        </>
    )
};

export default CardList;