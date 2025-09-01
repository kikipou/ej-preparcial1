import { useState, useEffect } from 'react';

const useSongs = () => {

    const [songs, setSongs] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        const getSongs = async () => {
            try {
                const data = await fetch('https://itunes.apple.com/search?term=music&entity=song&limit=100').then((res) => res.json());
                setSongs(data.results);
            }
            catch (error) {
                setError(error);
            }
            finally {
                setLoading(false);
            }
        }
        getSongs();
    },[]);

    return { songs, error, loading }
};

export default useSongs;