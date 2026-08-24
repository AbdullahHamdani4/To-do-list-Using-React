import React, { use } from "react";
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import './App.css'
import TodoItem from "./components/todoItem";

function App() {
  const [inputVal,setInputVal]=useState("");
  const [todos,setTodos]=useState([]);
  const [edit,setEdit]=useState(false)
  
  // const toast=(msg)=> toast(msg);
   
  const addTodo=()=>{
    if(inputVal.trim()){
      if(edit){
    const {id}=edit;
    let newTodo=todos.filter(each=>each.id !== id);
    setTodos([...newTodo,{id:id, todo:inputVal}])
    setEdit(false)
    setInputVal("")
    toast("Todo Updated")
   } else{
     let newTodo={
      id:crypto.randomUUID(),
      todo:inputVal
    }
    setTodos(prev=> [...prev,newTodo])
    setInputVal("") 
    toast("Todo Added")
   }
    }
    else toast("Todo is Empty")
 
  }

  const editTodo=({id})=>{
     let todo=todos.find(each => each.id === id);
     console.log(todo);
     setInputVal(todo.todo)
      setEdit(todo)  

  }

  const deleteTodo=(id)=>{
   let newTodo=todos.filter(each=>each.id !== id);
   setTodos(newTodo)
   setInputVal("")
   toast("Todo Deleted")
  }


    return(
    <>
    <div className="min-h-screen flex justify-center items-center flex-col bg-[#F5F6F8]">
   <div className="bg-white shadow-2xl p-4 rounded flex flex-col gap-2 w-[310px] sm:w-[400px]">
        <div>
        <h1 className=" text-xl sm:text-3xl font-poppins text-center">Todo Application</h1>

      </div>
      <div className="w-full text-[14px] sm:text-base">
       <form onSubmit={e=>e.preventDefault()}>
         <input type="text" value={inputVal} placeholder="What do you want to do?" className="border border-[#ccc] py-1 px-2 rounded-l w-[80%] outline-none" onChange={(e)=>{setInputVal(e.target.value)} }/>
        <button type="submit" className="w-[20%] border py-1 rounded-r border-[#ccc] cursor-pointer bg-[#f0eeee]" onClick={()=> addTodo()}>{edit? "Update":"Add"}</button>
       </form>
      </div>
      <div className="flex flex-col gap-2">
       {todos.length > 0 ? todos.map(each => <TodoItem key={each.id} todo={each} deleteHandler={deleteTodo} editHandler={editTodo}/>)  : <p className="text-center">Add Todos</p>}
      </div>
   </div>
    </div>
     <ToastContainer />
     </>
   )
}

export default App
