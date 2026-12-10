
import Header from './components/Header';
import UserCard from './components/UserCard';
import './App.css';

function App() {
    return (
        <div className="app">
            <Header title="User Directory" />

            <UserCard
                name="Kieran Luken"
                email="k.luken@westernsydney.edu.au"
                role="Administrator"
isActive={true}
            />
        </div>
    );
}

export default App;
