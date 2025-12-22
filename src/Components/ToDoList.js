import { useState , useEffect, use} from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToDo from './ToDo';

import { useDispatch } from "react-redux";
import { addTodo , getData} from "../features/todoSlice";

export default function ToDoList(){

    const dispatch = useDispatch();

    const [inputTitle , setInputTitle] = useState("");

    const [displayTodoType , setDisplayTodoType] = useState("all");


    useEffect(() => {
        const data = window.localStorage.getItem('page');
        if(data){
            dispatch(getData({data: JSON.parse(data)}))
        }
    }, []);

    function handleInputChange(event){
        setInputTitle(event.target.value);
    }

    // When Clicked on Add Button Update the todos 
    function addInputValueToArray(){
        dispatch(addTodo({title: inputTitle}));
        setInputTitle("");
    }


    function handleDisplayTodoType(event){
        setDisplayTodoType(event.target.value);
    }


    return(
        <Container className="container" maxWidth="md" >
            <Card sx={{ minWidth: 275 }} style={{maxHeight:"90vh",overflow:"scroll"}}>
                <CardContent>
                    <Typography variant='h2' gutterBottom sx={{ fontWeight:"400",textAlign:"center" }}>
                        مهامي
                    </Typography>
                    <Divider style={{marginTop:"-12px"}}/>
                    {/* Filters Buttons */}
                    <ToggleButtonGroup
                        value={displayTodoType}
                        color="primary"
                        exclusive
                        aria-label="Platform"
                        style={{margin:"18px auto",direction:"ltr",display:"flex",justifyContent:"center"}}
                        onChange={handleDisplayTodoType}
                    >
                        <ToggleButton value="non-complated">غيرمنجز</ToggleButton>
                        <ToggleButton value="complated">منجز</ToggleButton>
                        <ToggleButton value="all">الكل</ToggleButton>
                    </ToggleButtonGroup>
                    {/* Filters Buttons */}

                    {/* All ToDo */}
                    <ToDo stateForTypeofDisplay={displayTodoType}/>
                    {/* All ToDo */}

                    {/* Input + Add Button  */}
                    <Grid container spacing={1} style={{marginTop:"20px"}}>
                        <Grid size={8}>
                            <input value={inputTitle} className='input-value' placeholder='عنوان المهمة' onChange={(event)=>{
                                handleInputChange(event)
                            }}></input>
                        </Grid>

                        <Grid size={4}>

                            <Button 
                                className='butn-add'
                                variant='contained'
                                color='primary'
                                onClick={addInputValueToArray}
                                disabled={inputTitle.length === 0}
                            >
                                اضافة</Button>
                            
                        </Grid>
                    </Grid>
                    {/* Input + Add Button  */}
                    
                </CardContent>
            </Card>
        </Container>
    );
}





