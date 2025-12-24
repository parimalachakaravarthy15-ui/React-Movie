import react, { useEffect, useState } from "react"
import "./todolist.css"
import axios from "axios"
import 'bootstrap/dist/css/bootstrap.min.css';
import { RiEdit2Fill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
export default function Todolist(){


    const[inputtodo,setinputtodo]=useState("")
    const[apidata,setapidata]=useState([])

    const handleinput=(e)=>{
        setinputtodo(e.target.value)
    }


    useEffect(()=>{
        handleapiget();
    },[])

const handleadd= async()=>
{
    let body={

        task:inputtodo
    }

    let senddata = await axios.post("http://localhost:3000/todoList",body)
    handleapiget()
    setinputtodo("")
    alert("data added")
}

const handleedit= async(data)=>
{
let promptdata=prompt("Enter the Edit data",data.task);

let body={
    id:data.id,
    task:promptdata
}

let editdata=await axios.put("http://localhost:3000/todoList/"+data.id,body)
handleapiget()
}
const handledelete=async(id)=>
{
 let deletedata = await axios.delete("http://localhost:3000/todoList/"+id)
handleapiget()
}
    const handleapiget=async()=>{
        let data1=await axios.get("http://localhost:3000/todoList")
        setapidata(data1.data)
    }
    return(
        <div class="form1">
            <h1 className="head1">TODO LIST PROJECT</h1>
            <input value={inputtodo} onChange={handleinput}placeholder="Enter todolist details" />
            <button className="btn1" onClick={handleadd}>Add</button>
            <ol>
                {apidata.map((da) =>(
                   <div><li>{da.task}<button onClick={()=>handleedit(da)} className ="btn btn-secondary "><RiEdit2Fill /></button> <button onClick={()=>handledelete(da.id)} className ="btn btn-danger ml-5"size={20}><MdDelete /></button></li>
                   
                   </div>
                ))}

            </ol>
        </div>
    
)
}