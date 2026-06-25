import { useEffect, useState } from "react";

function Todolist() {
  const [todos, setTodos] = useState(["task 1", "task2", "task3", "task 4"]);
  const [inputValue, setInputValue] = useState("");

  console.log(inputValue);

  const addTodo = () => {
    if (inputValue.trim() === "") {
      alert("input is empty");
      return;
    }

    const newTodoList = [...todos, inputValue];

    setTodos(newTodoList);
    setInputValue("");
  };

  //  [1,2,3]
  //  n%2 == 0

  const deleteTodo = (indexToDelete) => {
    const updated = todos.filter((item, index) => index !== indexToDelete);
    setTodos(updated);
  };

  const fruit = {
    name: "mango",
    price: 3000,
  };

  useEffect(() => {
    localStorage.setItem("fruitList", JSON.stringify(fruit));
    localStorage.setItem("todolist", JSON.stringify(todos));
  }, []);

  return (
    <>
      <h1 className="text-center font-semibold">Todolist</h1>
      <div className="flex justify-center">
        <div>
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
              Add todo
            </button>
          </div>

          <div className="mt-4">
            {todos.map((item, index) => (
              <div className="flex gap-4 items-center">
                <li>
                  {item} {index}
                </li>
                <button
                  onClick={() => deleteTodo(index)}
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

export default Todolist;
