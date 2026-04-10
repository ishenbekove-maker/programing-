import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';

const TodoDetail = () => {
    const { id } = useParams();
    const todo = useSelector(state => 
        state.todos.todos.find(t => t.id === Number(id))
    );

    if (!todo) return <h2>Задача не найдена</h2>;

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
            <Link to="/">← Назад к списку</Link>
            <h1>{todo.title}</h1>
            <p><strong>Статус:</strong> {todo.completed ? 'Выполнено ✅' : 'В процессе'}</p>
            <p><strong>Описание:</strong> {todo.description || 'Нет описания'}</p>
            <p><strong>Приоритет:</strong> {todo.priority}</p>
            <p><strong>ID:</strong> {todo.id}</p>
        </div>
    );
};

export default TodoDetail;