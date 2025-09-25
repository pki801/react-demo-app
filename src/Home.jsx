import { Box, Card, CardContent, CardActionArea, CardMedia, Typography, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    const cards = [
        { title: "Love", image: "/love.jpg", description: "Click to see love songs!", path: "/love" },
        { title: "Dream", image: "/dream.jpeg", description: "Click to see dream songs!", path: "/dream" },
        { title: "Night", image: "/night.jpg", description: "Click to see night songs!", path: "/night" },
    ];

    const filteredCards = cards.filter(card =>
        card.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleLove = () => {
        navigate("/love");
    }

    const handleDream = () => {
        navigate("/dream");
    }

    const handleNight = () => {
        navigate("/night");
    }

  return (
    <Box 
        sx={{
            minHeight: "100vh",
            background: "linear-gradient(to bottom, #141e30, #f5fffa)", 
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
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                mt: 5,
                mb: 10
            }}
        >
            <Typography variant="h3" component="h1" sx={{ color: "#f5fffa" }}>
                Theme Song
            </Typography>
            <TextField
                variant="outlined"
                placeholder="Search..."
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                    position: "absolute",
                    top: 28,
                    right: 28,
                    backgroundColor: "white",
                    borderRadius: 1,
                    width: 250,
                }}
            />
        </Box>
        
        {filteredCards.length > 0 ? (
            <Box display="flex" gap={8} flexWrap="wrap" justifyContent="center">
                {filteredCards.map((card) => (
                    <Card key={card.title} sx={{ width: 300 }}>
                        <CardActionArea onClick={() => navigate(card.path)}>
                            <CardMedia
                                sx = {{ height: 300}}
                                image = {card.image}
                                title = {card.title}
                            />
                            <CardContent sx={{ background: "#f5fffa"}}>
                                <Typography gutterBottom variant="h5" component="div">
                                    {card.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {card.description}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                ))}
            </Box>
        ) : (
            <Typography variant="h6" sx={{ color: "#f5fffa", mt: 4 }}>
                No results found.
            </Typography>
        )}
    </Box>
  );
};

export default Home