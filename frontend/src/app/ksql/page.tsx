export default function KsqlPage() {
    return (
        <>
            <header className="page-header">
                <h1 className="page-title">ksqlDB</h1>
            </header>
            <div className="page-body">
                <div className="card" style={{ padding: 'var(--space-6)', textAlign: 'center' }}>
                    <h2>ksqlDB Query Editor</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                        SQL editor for real-time stream processing coming soon.
                    </p>
                </div>
            </div>
        </>
    );
}
