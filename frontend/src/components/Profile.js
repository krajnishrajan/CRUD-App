import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Profile() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) {
        return navigate('/login');
    }

    const initials = user.name
        ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    return (
        <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '40px' }}>
            <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Avatar Card */}
                <div className="glass-card" style={{ padding: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
                    {/* Avatar */}
                    <div style={{
                        width: '100px', height: '100px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #4F46E5, #ec4899)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '38px', fontWeight: '700', color: 'white',
                        boxShadow: '0 8px 32px rgba(79, 70, 229, 0.3)',
                    }}>
                        {initials}
                    </div>
                    <div>
                        <h2 style={{ margin: '0 0 6px 0', fontSize: '28px', color: 'var(--text-main)' }}>{user.name}</h2>
                        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '16px' }}>{user.email}</p>
                    </div>
                </div>

                {/* Info Card */}
                <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--text-muted)', fontWeight: '600' }}>Account Information</h3>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'rgba(79,70,229,0.06)', borderRadius: '10px' }}>
                        <span style={{ fontSize: '24px' }}>👤</span>
                        <div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '4px' }}>FULL NAME</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>{user.name}</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'rgba(79,70,229,0.06)', borderRadius: '10px' }}>
                        <span style={{ fontSize: '24px' }}>📧</span>
                        <div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '4px' }}>EMAIL</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>{user.email}</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'rgba(79,70,229,0.06)', borderRadius: '10px' }}>
                        <span style={{ fontSize: '24px' }}>🔒</span>
                        <div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '4px' }}>ACCOUNT STATUS</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: '#10B981' }}>Active</div>
                        </div>
                    </div>
                </div>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    style={{
                        padding: '16px', backgroundColor: 'var(--danger)', color: 'white', border: 'none',
                        borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.25)', fontFamily: 'Outfit, sans-serif', transition: 'all 0.2s',
                    }}
                    onMouseOver={e => e.target.style.backgroundColor = 'var(--danger-hover)'}
                    onMouseOut={e => e.target.style.backgroundColor = 'var(--danger)'}
                >
                    🚪 Logout
                </button>
            </div>
        </div>
    );
}

export default Profile;
