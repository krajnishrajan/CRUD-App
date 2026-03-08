import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';
import { AuthContext } from '../context/AuthContext';

function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) return setError('Passwords do not match');
        if (password.length < 6) return setError('Password must be at least 6 characters');

        setLoading(true);
        try {
            const response = await registerUser({ name, email, password });
            login({ name: response.data.name, email: response.data.email, _id: response.data._id }, response.data.token);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to sign up');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        padding: '14px 16px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '10px',
        fontSize: '15px', backgroundColor: 'rgba(255,255,255,0.85)', width: '100%',
        boxSizing: 'border-box', fontFamily: 'Outfit, sans-serif',
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', padding: '20px', boxSizing: 'border-box' }}>
            <div className="glass-card fade-in-up" style={{ width: '100%', maxWidth: '460px', padding: '48px 40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                    <div style={{ fontSize: '52px', marginBottom: '12px' }}>👋</div>
                    <h2 style={{ margin: 0, fontSize: '28px', background: 'linear-gradient(to right, var(--primary), #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                        Create Account
                    </h2>
                    <p style={{ margin: '8px 0 0 0', color: 'var(--text-muted)', fontSize: '15px' }}>Join us and manage your products!</p>
                </div>

                {error && (
                    <div style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#991B1B', padding: '14px', borderRadius: '10px', marginBottom: '20px', fontWeight: '600', fontSize: '14px', textAlign: 'center' }}>
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Full Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required style={inputStyle} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="john@example.com" required style={inputStyle} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Password</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" required style={inputStyle} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Confirm Password</label>
                        <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Re-enter password" required style={inputStyle} />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: '8px', padding: '16px', backgroundColor: '#10B981', color: 'white', border: 'none',
                            borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading ? 0.7 : 1, boxShadow: '0 4px 12px rgba(16,185,129,0.3)',
                            fontFamily: 'Outfit, sans-serif', transition: 'all 0.2s ease',
                        }}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '28px', fontSize: '14px', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '700' }}>Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;
