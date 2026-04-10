import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import AddTodo from './components/Todo/AddTodo';
import TodoList from './components/Todo/TodoList';
import TodoDetail from './pages/TodoDetail';

function App() {
    const todos = useSelector(state => state.todos.todos);

    return (
        <Router>
            <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
                {/* Навигация */}
                <nav style={{
                    background: '#2c3e50',
                    color: 'white',
                    padding: '16px 30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}>
                    <h1 style={{ margin: 0, fontSize: '24px' }}>
                        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                            Todo App (Redux)
                        </Link>
                    </h1>

                    <div>
                        <Link to="/" style={navLink}>Главная</Link>
                        <Link to="/todo" style={navLink}>Все задачи ({todos.length})</Link>
                    </div>
                </nav>

                <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 20px' }}>
                    <Routes>
                        {/* Главная страница */}
                        <Route path="/" element={
                            <div>
                                <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
                                    Добавить новую задачу
                                </h2>
                                <AddTodo />
                                <TodoList />
                            </div>
                        } />

                        {/* Страница всех задач */}
                        <Route path="/todo" element={
                            <div>
                                <h2>Список всех задач</h2>
                                <TodoList />
                            </div>
                        } />

                        {/* Детальная страница задачи (GET by ID) */}
                        <Route path="/todo/:id" element={<TodoDetail />} />

                        {/* Если маршрут не найден */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

const navLink = {
    color: 'white',
    textDecoration: 'none',
    marginLeft: '20px',
    fontSize: '16px',
    fontWeight: '500'
};

export default App;