import Header from './components/Header';
import UserList from './components/UserList';
import UserStats from './components/UserStats';
import './App.css';

const USERS = [
    {
        id: 1,
        name: 'Alice Chen',
        email: 'alice@example.com',
        role: 'Administrator',
        isActive: true
    },
    {
        id: 2,
        name: 'Bob Nguyen',
        email: 'bob@example.com',
        role: 'Editor',
        isActive: true
    },
    {
        id: 3,
        name: 'Carol Smith',
        email: 'carol@example.com',
        role: 'Viewer',
        isActive: false
    },
    {
        id: 4,
        name: 'David Park',
        email: 'david@example.com',
        role: 'Administrator',
        isActive: false
    }
];

function App() {
    return (
        <div className="app">
           <Header title="User Directory" />
<UserStats users={USERS} />
<UserList users={USERS} />
        </div>
    );
}

export default App;
