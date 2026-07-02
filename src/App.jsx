import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { TodoForm } from './components/Todos/TodoForm';
import { TodoList } from './components/Todos/TodoList';
import './App.css';

function App() {
	const [todos, setTodos] = useState([]);
	const addTodoHandler = text => {
		const newTodo = {
			text,
			id: uuidv4(),
			isCompleted: false,
		};
		setTodos([...todos, newTodo]);
	};

	return (
		<div className="app">
			<h1>Todo App</h1>
			<TodoForm addTodo={addTodoHandler} />
			<TodoList todos={todos} />
		</div>
	);
}

export default App;
