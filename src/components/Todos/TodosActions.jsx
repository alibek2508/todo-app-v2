import { RiRefreshLine, RiDeleteBin2Line } from 'react-icons/ri';
export const TodosActions = ({ clearTodo, deleteCompletedTodo, todo }) => {
	const hasCompleted = todo.some(todo => todo.isCompleted);
	return (
		<div>
			<button>
				<RiRefreshLine onClick={clearTodo} />
			</button>
			<button disabled={!hasCompleted}>
				<RiDeleteBin2Line onClick={deleteCompletedTodo} />
			</button>
		</div>
	);
};
