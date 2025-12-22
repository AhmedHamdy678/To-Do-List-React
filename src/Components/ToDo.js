import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Fragment, useState , useMemo} from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
// Imports For Dialog Modal
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
// Imports For Dialog Modal

import { useDispatch , useSelector} from "react-redux";
import { toggleTodo , deleteTodo, updateTodos } from "../features/todoSlice";


export default function ToDo({stateForTypeofDisplay}){

    const dispatch = useDispatch();
    const todos = useSelector((state)=>{
        return state.todos.todos;
    })


    // Use State For Confirm Update Todo 
    const [updateTodo , setUpdateTodo] = useState({title:"",details:""});


    // Use State For Open And Close Dialog Modal 
    const [showDeleteModal , setShowDeleteModal] = useState(false);

    // Use State For Update Dialog Modal 
    const [modalUpdate , setModalUpdate] = useState(false);

    // use State For storage Id for todo in selectedTodoId 
    const [selectedTodoId, setSelectedTodoId] = useState(null);



    // Function toggleStatus For Check CheckButton Complated or No 
    function toggleStatus(id){
        dispatch(toggleTodo({id}))
    }


    // Function For Show the Modal Delete 
    function showModalDelet(id){
        setSelectedTodoId(id);
        setShowDeleteModal(true);
    }


    // Function For Delete To Do After Open The Modal Delete 
    function deleteToDo(){
        dispatch(deleteTodo({selectedTodoId}));
        setShowDeleteModal(false);
        setSelectedTodoId(null);
    }


    // Function To Show the Modal Update
    function showModalUpdate(id){
        const toDoUpdate = todos.find((t)=>{
                return t.id === id;
            });
            if(toDoUpdate){
                setUpdateTodo({
                    title: toDoUpdate.title,
                    details: toDoUpdate.details,
                });
            }
        setModalUpdate(true);
        setSelectedTodoId(id);
    }


    // Function To Sure Updating Operation When Press Sure Button
    function confirmUpdateTodo(){
        dispatch(updateTodos({selectedTodoId,updateTodo}));
        closeModalUpdate();
    }


    // Function To Close the Modal Dialog 
    function closeModalDelete(){
        setShowDeleteModal(false);
        setSelectedTodoId(null);
    }


    // Function For Close Modal Update 
    function closeModalUpdate(){
        setModalUpdate(false);
        setSelectedTodoId(null);
    }


    // Function To Handle And Change the Title to up update it  For this Todo when doing This prcess 
    function handleUpdateTodoTitle(event){
        setUpdateTodo({...updateTodo, title: event.target.value});
    }

    // Function To Handle And Change the Details to up update it  For this Todo when doing This prcess 
    function handleUpdateTodoDetails(event){
        setUpdateTodo({...updateTodo, details: event.target.value});
    }

    
    // Filteration Operation 
    let todoToBeRender = todos;

    const todoComplated =  useMemo(()=>{
        return todos.filter((t)=>{
            return t.complated;
        });
    },[todos]);


    const todoNotComplated = useMemo(()=>{
        return todos.filter((t)=>{
            return !t.complated;
        });
    }, [todos]);


    if(stateForTypeofDisplay === "complated"){
        todoToBeRender = todoComplated;
    }
    else if(stateForTypeofDisplay === "non-complated"){
        todoToBeRender = todoNotComplated;
    }


    // Mapping function to Show the todo components 
    const toDo = todoToBeRender.map((t)=>{
        return(
            <Fragment key={t.id}>
                <Card sx={{ minWidth: 275 }}>
                    <CardContent className='todo-components' key={t.id}> 
                        <Grid className="mini-flex" container spacing={0.4}>
                            <Grid size={{ xs: 8}}>
                                <Typography variant='h5' style={{textDecoration: t.complated ? "line-through" : null}}>{t.title}</Typography>
                                <Typography variant='h6'>{t.details}</Typography>
                            </Grid>

                            <Grid className="flex" size={{ xs: 4}}>
                                {/* Button Check  */}
                                <IconButton onClick={()=>{
                                    toggleStatus(t.id);
                                }} className='iconButton' style={{
                                    color: t.complated === false ? "#8bc34a" : "white",
                                    backgroundColor: t.complated === false ? "white" : "green",
                                    border:"solid #8bc34a 3px"}}>
                                    <CheckIcon/>
                                </IconButton>
                                {/* Button Check  */}
                                {/* Button Update  */}
                                <IconButton className='iconButton' style={{
                                    color:"#1769aa",
                                    backgroundColor:"white",
                                    border:"solid #1769aa 3px"}}
                                    onClick={()=>{showModalUpdate(t.id);}}
                                    >
                                    <EditIcon/>
                                </IconButton>
                                {/* Button Update  */}
                                {/* Button Delete  */}
                                <IconButton className='iconButton' style={{
                                    color:"red",
                                    backgroundColor:"white",
                                    border:"solid red 2px"}}>
                                    <DeleteIcon onClick={()=>{
                                        showModalDelet(t.id);
                                    }}/>
                                </IconButton>
                                {/* Button Delete  */}
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Fragment>
        );
    });

    // Main Return For Main Component todo 
    return(
        <Fragment >
            {/* Code For Delete Dialog Modal */}
            <Dialog
                open={showDeleteModal}
                onClose={closeModalDelete}
                style={{direction:"rtl"}}
            >
                <DialogTitle>
                    هل أنت متأكد من رغبتك في حذف المهمة؟
                </DialogTitle>
                <DialogContent>
                <DialogContentText>
                    لا يمكنك التراجع عن الحذف في حال اختيار زر: (حذف)
                </DialogContentText>
                </DialogContent>
                <DialogActions>
                <Button onClick={closeModalDelete}>اغلاق</Button>
                <Button onClick={()=>{
                    deleteToDo();
                }} autoFocus>نعم قم بالحذف</Button>
                </DialogActions>
            </Dialog>
            {/* Code For Delete Dialog Modal */}
            {/* Code For Update Dialog Modal */}
            <Dialog open={modalUpdate} onClose={closeModalUpdate} style={{direction:"rtl"}}>
                <DialogTitle>تعديل المهمة</DialogTitle>
                <DialogContent>
                <DialogContentText style={{width:" 400px"}}>
                    
                </DialogContentText>
                <TextField
                    value={updateTodo.title}
                    autoFocus
                    margin="dense"
                    id="name"
                    name="email"
                    label="العنوان"
                    type="text"
                    fullWidth
                    variant="standard"
                    onChange={(event)=>{
                        handleUpdateTodoTitle(event);
                    }}
                />
                <TextField
                    value={updateTodo.details}
                    autoFocus
                    margin="dense"
                    id="name"
                    name="email"
                    label="التفاصيل"
                    type="text"
                    fullWidth
                    variant="standard"
                    onChange={(event)=>{
                        handleUpdateTodoDetails(event);
                    }}
                />
                </DialogContent>

                <DialogActions>
                <Button onClick={closeModalUpdate}>الغاء</Button>
                <Button onClick={()=>{
                    confirmUpdateTodo();
                }}>تعديل</Button>
                </DialogActions>
            </Dialog>
            {toDo}
        </Fragment>
    );
}