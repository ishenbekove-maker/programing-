import { useSelector, useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../../redux/todoSlice';
import { Link } from 'react-router-dom';

const TodoList = () => {
    const todos = useSelector(state => state.todos.todos);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Мой Todo список ({todos.length})</h2>
            {todos.map(todo => (
                <div key={todo.id} style={{
                    padding: '12px',
                    margin: '8px 0',
                    background: '#fff',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                }}>
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => dispatch(toggleTodo(todo.id))}
                    />
                    <div style={{ flex: 1 }}>
                        <Link to={`/todo/${todo.id}`} style={{ textDecoration: 'none', color: 'black' }}>
                            <strong style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                                {todo.title}
                            </strong>
                        </Link>
                        <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
                            {todo.description}
                        </p>
                    </div>
                    <button onClick={() => dispatch(deleteTodo(todo.id))} style={{ color: 'red' }}>
                        Удалить
                    </button>
                </div>
            ))}
        </div>
    );
};

export default TodoList;