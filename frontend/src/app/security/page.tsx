export default function SecurityPage() {
    return (
        <>
            <header className="page-header">
                <h1 className="page-title">Security</h1>
            </header>
            <div className="page-body">
                <div className="card" style={{ padding: 'var(--space-6)', textAlign: 'center' }}>
                    <h2>Security & ACL Management</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                        ACL management, audit logs, and user management coming soon.
                    </p>
                </div>
            </div>
        </>
    );
}
