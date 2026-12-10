import UserCard from './UserCard';

function UserList({ users }) {
    return (
        <div className="user-list">
            {users.map(user => (
                <UserCard
                    key={user.id}
                    name={user.name}
                    email={user.email}
                    role={user.role}
                    isActive={user.isActive}
                />
            ))}
        </div>
    );
}

export default UserList;
