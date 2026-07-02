import { useState } from 'react';
import styles from './TodoForm.module.css';

export const TodoForm = ({ addTodo }) => {
	const [text, setText] = useState('');
	const addTodoChangeText = event => {
		setText(event.target.value);
	};
	const addTodoSummit = event => {
		event.preventDefault();
		addTodo(text);
		setText('');
	};
	return (
		<div className={styles.inputForm}>
			<form onSubmit={addTodoSummit}>
				<input type="text" onChange={addTodoChangeText} value={text} />
				<button type="submit">Send</button>
			</form>
		</div>
	);
};
