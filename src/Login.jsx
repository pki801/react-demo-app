import { styled } from '@mui/material';
import { Box, Paper, Typography, TextField, Button } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import logo from '../youbloom.jpeg';
import { useState } from 'react';

const Login = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");

    const handleLogin = () => {
        if (!phone) {
            setError("Please enter your phone number.");
            return;
        }

        const phoneRegex = /^\+1\d{10}$/;
        if (!phoneRegex.test(phone)) {
            setError("Invalid phone number format. Example: +12345678900");
            return;
        }

        setError("");
        navigate("/home");
    }

  return (
    <Container>
        <Card elevation={3}>
            <Logo src={logo} alt="Logo" />
            <Typography variant="h5" gutterBottom>
                Welcome to youbloom!
            </Typography>
            <TextField 
                label="Phone Number: +1xxxxxxxxxx" 
                variant="outlined" 
                fullWidth margin="normal" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={Boolean(error)}
                helperText={error}
                inputProps={{
                    style: {
                        padding: '20px',
                        fontSize: '20px',
                    },
                }} 
            />
            <LoginButton 
                variant="contained" 
                color="primary" 
                fullWidth
                onClick={handleLogin}
            >
                Login
            </LoginButton>
        </Card>
    </Container>
  )
}

export default Login

const Container = styled(Box) ({
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#951F1F",
});

const Card = styled(Paper) ({
    padding: "80px",
    borderRadius: "16px",
    textAlign: "center",
});

const Logo = styled("img") ({
    width: "120px",
    marginBottom: "20px",
});

const LoginButton = styled(Button) ({
    marginTop: "16px",
});