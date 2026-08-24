import React from 'react'

const todoItem = ({todo,editHandler,deleteHandler}) => {
  return (
   <div className="flex gap-2 border px-1 py-2 rounded items-center justify-center text-[14px] sm:text-base">
          <input type="checkbox" name="" id="" className=""/>
          <p className="w-[80%] h-auto ">{todo.todo}</p>
          <div className="flex">
            <i className="fa-regular fa-trash-can" onClick={()=>deleteHandler(todo.id)}></i>
            <i className="fa-regular fa-pen-to-square ml-0.5" onClick={()=>editHandler(todo)}></i>
          </div>
        </div> 
)
}

export default todoItem