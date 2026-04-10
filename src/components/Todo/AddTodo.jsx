import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../../redux/todoSlice';

const AddTodo = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            dispatch(addTodo({ title, description }));
            setTitle('');
            setDescription('');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
            <input
                type="text"
                placeholder="Название задачи"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ padding: '10px', width: '300px', marginRight: '10px' }}
            />
            <input
                type="text"
                placeholder="Описание (необязательно)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ padding: '10px', width: '300px', marginRight: '10px' }}
            />
            <button type="submit" style={{ padding: '10px 20px' }}>Добавить</button>
        </form>
    );
};

export default AddTodo;