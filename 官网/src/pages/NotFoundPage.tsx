import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div style={{ padding: '100px 0', textAlign: 'center' }}>
      <h1 style={{ fontSize: 72, color: '#1677ff', marginBottom: 16 }}>404</h1>
      <p style={{ fontSize: 18, color: '#666', marginBottom: 32 }}>页面未找到</p>
      <Link
        to="/"
        style={{
          padding: '10px 32px',
          background: '#1677ff',
          color: '#fff',
          borderRadius: 8,
          fontSize: 16,
        }}
      >
        返回首页
      </Link>
    </div>
  );
}

export default NotFoundPage;
