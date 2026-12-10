import UserCard from './UserCard';

function UserList({ users }) {
    if (users.length === 0) {
    return <p className="empty-message">No users found.</p>;
}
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
