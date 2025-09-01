import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from "@fortawesome/free-regular-svg-icons";

const CardSong = ({ song }) => {

    return (
        <div>
            <h2>{song.trackName}</h2>
            <p>{song.artistName}</p>
            <img src={song.artworkUrl100} alt={song.trackName} />
            <FontAwesomeIcon icon={faHeart} />
        </div>
    );
};

export default CardSong;
