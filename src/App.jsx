import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { TodoForm } from './components/Todos/TodoForm';
import { TodoList } from './components/Todos/TodoList';
import './App.css';
import { TodosActions } from './components/Todos/TodosActions';

function App() {
	const [todos, setTodos] = useState([]);
	const addTodoHandler = text => {
		const newTodo = {
			text,
			id: uuidv4(),
			isCompleted: false,
		};
		if (newTodo.text.trim().length > 0) {
			setTodos([...todos, newTodo]);
		}
	};
	const deleteTodoHandler = id => {
		setTodos(todos.filter(todo => todo.id !== id));
	};

	const completedTodoHandler = id => {
		setTodos(
			todos.map(todo =>
				todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
			),
		);
	};
	const deleteCompletedTodoHandler = () => {
		setTodos(todos.filter(todo => !todo.isCompleted));
	};

	const clearTodoHandler = () => {
		setTodos([]);
	};

	return (
		<div className="app">
			<h1>Todo App</h1>
			<TodoForm addTodo={addTodoHandler} />
			{todos.length > 0 && (
				<TodosActions
					todo={todos}
					clearTodo={clearTodoHandler}
					deleteCompletedTodo={deleteCompletedTodoHandler}
				/>
			)}
			<TodoList
				todos={todos}
				deleteTodo={deleteTodoHandler}
				isCompleted={completedTodoHandler}
			/>
			{!todos.length && <p>Todo list is empty</p>}
		</div>
	);
}

export default App;
