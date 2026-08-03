import { useState } from "react";

function Todolist2() {
  const [inputValue, setInputValue] = useState("");

  const [idCounter, setIdCounter] = useState(3);
  const [editingId,setEditingId] = useState(null)

  const [todos, setTodos] = useState([
    {
      id: 1,
      task: "task1",
      completed: true,
    },
    {
      id: 2,
      task: "task2",
      completed: false,
    },
  
  ]);

  //   console.log(todos);

  const addTodo = () => {
    if (editingId){
      const updatedTodo = todos.map((item,index)=> (
        item.id === editingId ? {...item,task:inputValue} : item
      ))
      setTodos(updatedTodo)
      setEditingId(null)
      
    }
    else{
    const newTask = {
      id: idCounter,
      task: inputValue,
      completed: false,
    };
    const newTodoList = [...todos, newTask];

    setTodos(newTodoList);
    
    console.log(newTask.id);
  }
  setInputValue("");
    setIdCounter((prev) => prev + 1);
  };


  // const newTask = {
  //   id: idCounter,
  //   task: inputValue,
  //   completed: false,
  // };

  //  [1,2,3]
  //  n%2 == 0

  // const deleteTodo = (indexToDelete) => {
  //   const updated = todos.filter((item, index) => index !== indexToDelete);
  //   setTodos(updated);
  // };

  const deleteTodo = (idToDelete) => {
    const updated = todos.filter((item) => item.id !== idToDelete);
    setTodos(updated);
  };

  // const toggleDone = (indexToComplete) => {
  //   const updated = todos.map((item, index) =>
  //     index === indexToComplete
  //       ? { ...item, completed: !item.completed }
  //       : item,
  //   );
  //   setTodos(updated);
  // };

  const toggleDone = (idToComplete) => {
    const updated = todos.map((item) =>
      item.id === idToComplete ? { ...item, completed: !item.completed } : item,
    );
    setTodos(updated);
  };


  const handleEdit = (itemToEdit)=> {
    setInputValue(itemToEdit.task)
    setEditingId(itemToEdit.id)

  }
  return (
    <>
      <h1 className="text-center font-semibold">Todolist</h1>
      <div className="flex justify-center">
        <div>
          Edit id is  :{editingId}
          <div>
            <input
              value={inputValue}
              type="text"
              placeholder="enter a task"
              className="border border-gray-300"
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              onClick={addTodo}
              className="border border-gray-200 bg-gray-500 px-4 py-2"
            >
                 {editingId ? "Update" : "Add"} todo
            </button>
          </div>

          <div className="mt-4">
            {todos.map((item, index) => (
           
              <div key={index} className="flex gap-4 items-center">
                <li
                  className={`${item.completed ? "text-red-400 line-through" : ""}`}
                >
                  {item.task}
                </li>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onClick={() => toggleDone(item.id)}
                />
                <button onClick={()=>handleEdit(item)}>
Edit
                </button>
                <button
                  onClick={() => deleteTodo(item.id)}
                  className="border border-gray-200 bg-gray-500 px-4 py-2 "
                >
                  x
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Todolist2;