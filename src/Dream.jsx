import { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material"
import { styled } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const SongList = styled("ol")(({ theme }) => ({
    listStyle: "-moz-initial",
    padding: 0,
    margin: -5,
    width: "80%",
    maxWidth: "600px",
}));

const SongItem = styled("li")(({ theme }) => ({
    padding: "12px 16px",
    marginBottom: "12px",
    borderRadius: "8px",
    backgroundColor: "#ffffffaa",
    fontFamily: ['Bungee', 'sans-serif'].join(','),
    fontSize: "15px",
    color: "#111",
    transition: "background-color 0.3s ease",
    "&:hover": {
        backgroundColor: "#5F9EA0",
        cursor: "pointer",
  },
}));

const Dream = () => {
    const navigate = useNavigate();
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://itunes.apple.com/search?term=dream&entity=song&limit=25")
            .then(res => res.json())
            .then(data => setSongs(data.results))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;

  return (
    <Box 
        sx={{
            position: "relative",
            minHeight: "100vh",
            backgroundImage: "linear-gradient(to bottom right, #0f2027, #203a43, #2c5364, #548ba3ff)", 
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pt: 8,
            pb: 8,
            boxSizing: "border-box",
        }}
    >
        <Button 
            variant="text" 
            size="large" 
            sx={{ 
                position: "absolute",
                top: 16,
                left: 16,
                color: "#5F9EA0"
            }}
            onClick={() => navigate(-1)}
        >
            Back
        </Button>
        <Typography variant="h3" component="h1" sx={{ color: "#f5fffa", mb: 8 }}>
            Top Dream Songs
        </Typography>
        <SongList>
            {songs.map(song => (
                <SongItem key={song.trackId}>
                    {song.trackName} - {song.artistName}
                </SongItem>
            ))}
        </SongList>
    </Box>
  )
}

export default Dream