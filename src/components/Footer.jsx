import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <div className="logo-zone">⓵ZONE</div>
          <span>Powered by <b>Eventista</b></span>
        </div>

        <p className="footer-desc">
          IZONE là nền tảng phân phối vé sự kiện, vật phẩm & quà lưu niệm được
          phát triển và vận hành bởi EVENTISTA, nhằm mang đến những trải nghiệm
          toàn diện cho người hâm mộ trong việc kết nối và tương tác với các
          nghệ sĩ giải trí.
        </p>

        <div className="footer-links">
          <a>Hướng dẫn thanh toán</a>
          <a>Chính sách quyền riêng tư</a>
          <a>Điều khoản sử dụng</a>
          <a>Điều kiện vận chuyển và giao nhận</a>
          <a>Chính sách đổi trả và hoàn tiền</a>
          <a>Câu hỏi thường gặp</a>
        </div>

        <div className="footer-info">
          <div>
            <h3>Liên hệ/Hỗ trợ</h3>
            <p><b>Email:</b> support@eventista.vn</p>
            <p><b>Hotline:</b> +84 8 32 338 688</p>
            <p><b>Social</b></p>
            <div className="icons">
              <span>f</span><span>m</span><span>◎</span>
            </div>
          </div>

          <div>
            <h3>Chứng nhận bởi</h3>
            <img className="cert" src="/src/assets/cert.png" alt="" />
          </div>

          <div>
            <h3>Kết nối với chúng tôi</h3>
            <p>https://eventistax.com</p>
            <div className="icons">
              <span>f</span><span>♪</span><span>in</span>
            </div>
          </div>

          <div>
            <h3>Phương thức thanh toán</h3>
            <div className="payment">
              <span>Pay</span>
              <span>KHQR</span>
              <span>QRIS</span>
              <span>VNPAY</span>
              <span>Zalo</span>
              <span>VISA</span>
              <span>MC</span>
            </div>
          </div>
        </div>

        <h2 className="eventista">EVENTISTA</h2>

        <div className="footer-address">
          <div>
            <h3>Việt Nam</h3>
            <ul>
              <li>38/15B Nguyễn Văn Trỗi, Phường Cầu Kiệu, Thành phố Hồ Chí Minh.</li>
              <li>Công ty TNHH Eventista. GPDKKD số 0110372057.</li>
            </ul>
          </div>

          <div>
            <h3>HongKong:</h3>
            <ul>
              <li>SUITE C, LEVEL 7, WORLD TRUST TOWER, 50 STANLEY STREET.</li>
              <li>Business Reg Number: 75914577-000-11-23-7.</li>
            </ul>
          </div>

          <div>
            <h3>United State:</h3>
            <ul>
              <li>Eventista LLC</li>
              <li>1001 S Main ST STE 600 Kalispell, MT 59901</li>
            </ul>
          </div>
        </div>

        <p className="copyright">©2025 Bản quyền thuộc về Eventista</p>
      </div>
    </footer>
  );
}