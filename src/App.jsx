import Login from './Login';
import Home from './Home';
import Love from './Love';
import Dream from './Dream';
import Night from './Night';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: ['Bungee', 'sans-serif'].join(','),
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/love" element={<Love />} />
          <Route path="/dream" element={<Dream />} />
          <Route path="/night" element={<Night />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App