import './Home.css'

export default function Home({ user, onLogout }) {
  const currentTime = new Date().toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-header">
          <div className="header-top">
            <h1>Xin Chào, <span className="user-name">{user.name}</span>! 👋</h1>
            <button onClick={onLogout} className="btn-logout">
              Đăng Xuất
            </button>
          </div>
          <p className="header-subtitle">Đã đăng nhập lúc {currentTime}</p>
        </div>

        <div className="user-info-card">
          <div className="info-header">
            <h2>Thông Tin Tài Khoản</h2>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <label>Tên:</label>
              <p>{user.name}</p>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <p>{user.email}</p>
            </div>
            <div className="info-item">
              <label>ID Người Dùng:</label>
              <p>#{user.id}</p>
            </div>
            <div className="info-item">
              <label>Trạng Thái:</label>
              <p><span className="status-badge">Đã Xác Thực</span></p>
            </div>
          </div>
        </div>

        <div className="welcome-card">
          <h2>Chào Mừng Bạn Đến Với Demo</h2>
          <p>
            Đây là một ứng dụng demo đơn giản về hệ thống đăng nhập. 
            Dữ liệu được lưu tạm thời trong bộ nhớ và sẽ mất khi reload server.
          </p>
          <div className="features">
            <h3>Các tính năng:</h3>
            <ul>
              <li>✅ Đăng ký tài khoản mới</li>
              <li>✅ Đăng nhập an toàn</li>
              <li>✅ Giao diện hiện đại</li>
              <li>✅ Responsive trên mobile</li>
              <li>✅ Backend Express.js</li>
              <li>✅ Frontend React + Vite</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
