import { RiTodoFill, RiDeleteBin2Fill } from 'react-icons/ri';
import { FaCheck } from 'react-icons/fa6';
import styles from './Todo.module.css';
export const Todo = ({ todo, deleteTodo, isCompleted }) => {
	return (
		<div
			className={`${styles.todo} ${todo.isCompleted ? styles.isCompleted : ''}`}
		>
			<RiTodoFill className={styles.todoIcon} />
			<h2>{todo.text}</h2>
			<RiDeleteBin2Fill
				className={styles.todoDeleteIcon}
				onClick={() => {
					deleteTodo(todo.id);
				}}
			/>
			<FaCheck
				className={styles.todoCheckIcon}
				onClick={() => isCompleted(todo.id)}
			/>
		</div>
	);
};
