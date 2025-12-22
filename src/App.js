import './App.css';
import { useState } from 'react';
import ToDoList from './Components/ToDoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import SnakBar from './Components/SnakBar';


const theme = createTheme({
  typography: {
    fontFamily: ["Alex"]
  },
  palette: {
    primary:{
      main:"#c51162",
    }
  }
});


function App(){
  const [open, setOpen] = useState(false);
  const [message , setMessage] = useState("");

  return (
    <ThemeProvider theme={theme}>
      <div className="App" dir='rtl'>
        <ToDoList/>
      </div>
    </ThemeProvider>
  );
}

export default App;
