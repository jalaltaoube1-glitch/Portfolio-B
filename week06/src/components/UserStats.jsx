function UserStats({ users }) {
    const totalUsers = users.length;

    const activeCount = users.filter(
        u => u.isActive === true
    ).length;

    const adminCount = users.filter(
        u => u.role === 'Administrator'
    ).length;

    return (
        <div className="user-stats">
            <div className="stat">
                <span className="stat-value">{totalUsers}</span>
                <span className="stat-label">Total Users</span>
            </div>

            <div className="stat">
                <span className="stat-value">{activeCount}</span>
                <span className="stat-label">Active</span>
            </div>

            <div className="stat">
                <span className="stat-value">{adminCount}</span>
                <span className="stat-label">Administrators</span>
            </div>
        </div>
    );
}

export default UserStats;
