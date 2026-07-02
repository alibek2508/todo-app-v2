import { Todo } from './Todo';
import styles from './TodoList.module.css';
export const TodoList = ({ todos, deleteTodo, isCompleted }) => {
	return (
		<div className={styles.todoList}>
			{todos.map(todo => (
				<Todo
					todo={todo}
					key={todo.id}
					deleteTodo={deleteTodo}
					isCompleted={isCompleted}
				/>
			))}
		</div>
	);
};
