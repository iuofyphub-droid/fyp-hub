import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiBarChart2, FiShield } from 'react-icons/fi';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div style={{ background: '#1e3a8a', color: 'white', padding: '80px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>
          IUO FYP Hub
        </h1>
        <p style={{ fontSize: '18px', marginBottom: '30px' }}>
          Igbinedion University's centralized repository for Final Year Projects
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/register"
            style={{
              padding: '12px 32px',
              background: '#d4af37',
              color: '#1e3a8a',
              borderRadius: '8px',
              fontWeight: 'bold',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            Get Started <FiArrowRight />
          </Link>
          <Link
            to="/search"
            style={{
              padding: '12px 32px',
              border: '2px solid white',
              color: 'white',
              borderRadius: '8px',
              fontWeight: 'bold',
              textDecoration: 'none'
            }}
          >
            Browse Projects
          </Link>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: '80px 20px', background: '#f3f4f6' }}>
        <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: 'bold', marginBottom: '40px', color: '#1e3a8a' }}>
          Why IUO FYP Hub?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          {[
            { icon: '⭐', title: 'Quality Assured', desc: 'All projects are reviewed and approved by faculty members' },
            { icon: '📊', title: 'Comprehensive', desc: 'Browse projects across all faculties and departments' },
            { icon: '🔒', title: 'Secure & Private', desc: 'Secure authentication and controlled access' }
          ].map((f, i) => (
            <div key={i} style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '32px', marginBottom: '15px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '10px', color: '#1e3a8a' }}>{f.title}</h3>
              <p style={{ color: '#666' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: '#1e3a8a', color: 'white', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '15px' }}>
          Ready to Share Your Project?
        </h2>
        <p style={{ marginBottom: '25px' }}>Join thousands of students uploading and sharing their research</p>
        <Link
          to="/register"
          style={{
            padding: '12px 32px',
            background: '#d4af37',
            color: '#1e3a8a',
            borderRadius: '8px',
            fontWeight: 'bold',
            textDecoration: 'none',
            display: 'inline-block'
          }}
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}
