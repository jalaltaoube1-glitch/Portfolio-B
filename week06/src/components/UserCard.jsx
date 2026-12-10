function UserCard({ name, email, role, isActive }) {
    return (
        <div className={`user-card ${isActive ? 'active' : 'inactive'}`}>

            <h3>{name}</h3>

            <p className="user-email">{email}</p>

            <span className="user-role">{role}</span>
{isActive
    ? <span className="badge active">Active</span>
    : <span className="badge inactive">Inactive</span>
}{role === 'Administrator' && (
    <span className="badge admin">Admin</span>
)}
        </div>
    );
}

export default UserCard;
