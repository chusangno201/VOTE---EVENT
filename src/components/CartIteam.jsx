import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CartIteam.css";

export default function CartIteam() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("bank");

  const votePackages = [
    { point: 1, label: "1 điểm", price: "Miễn phí" },
    { point: 20, label: "20 điểm", price: "10,000đ" },
    { point: 50, label: "50 điểm", price: "20,000đ" },
    { point: 150, label: "150 điểm", price: "50,000đ" },
    { point: 300, label: "300 điểm", price: "100,000đ" },
    { point: 600, label: "600 điểm", price: "200,000đ" },
    { point: 1550, label: "1,550 điểm", price: "500,000đ" },
    { point: 3500, label: "3,500 điểm", price: "1,000,000đ" },
    { point: 11000, label: "11,000 điểm", price: "3,000,000đ" },
  ];

  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem("rankingData");

    if (savedData) {
      return JSON.parse(savedData);
    }

    return Array.from({ length: 30 }, (_, index) => ({
      rank: index + 1,
      sbd: String(101 + index).padStart(3, "0"),
      name: [
        "TRẦN THUỶ NGÂN",
        "NGUYỄN KỲ ANH THƯ",
        "BÙI THU UYÊN",
        "NGUYỄN THỊ PHƯƠNG GIANG",
        "TRƯƠNG NGỌC HUYỀN",
        "LÊ HOÀNG ANH",
      ][index % 6],
      votes: Math.floor(Math.random() * 50000) + 5000,
      image: `/src/assets/image${(index % 6) + 1}.jpg`,
    }));
  });

  useEffect(() => {
    localStorage.setItem("rankingData", JSON.stringify(data));
  }, [data]);

  const top3 = [data[1], data[0], data[2]];
  const others = data.slice(3);

  const openPayment = (item) => {
    setSelectedItem(item);
    setSelectedPackage(votePackages[1]);
    setPaymentMethod("bank");
  };

  const closePayment = () => {
    setSelectedItem(null);
    setSelectedPackage(null);
  };

  const handlePayment = () => {
    const methodName =
      paymentMethod === "bank"
        ? "Chuyển khoản Ngân Hàng"
        : paymentMethod === "zalopay"
        ? "Ví điện tử ZaloPay"
        : "Thẻ tín dụng";

    setData((prevData) =>
      prevData.map((item) =>
        item.sbd === selectedItem.sbd
          ? {
              ...item,
              votes: Number(item.votes) + Number(selectedPackage.point),
            }
          : item
      )
    );

    alert(
      `Thanh toán thành công!

Thí sinh: ${selectedItem.name}
SBD: ${selectedItem.sbd}
Điểm cộng: ${selectedPackage.point}
Số tiền: ${selectedPackage.price}
Phương thức: ${methodName}`
    );

    closePayment();
  };

  const filterData = (list) =>
    list.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sbd.includes(search)
    );

  const renderCard = (item, extraClass = "") => (
    <div className={`card ${extraClass}`} key={item.rank}>
     <div
  className="image-box"
  onClick={() =>
    navigate(`/thi-sinh/${item.sbd}`, {
      state: item,
    })
  }
>
  <img src={item.image} alt={item.name} />
</div>

      <div className="info">
        <span>SBD: {item.sbd}</span>
        <div></div>
        <strong>{item.votes.toLocaleString("en-US")}</strong>
      </div>

      <h3>{item.name}</h3>

      <div className="bottom">
        <button onClick={() => openPayment(item)}>Bình chọn</button>

        <div className="rank-box">
          <img
            src="https://misscosmotphcm.1vote.vn/_next/static/media/laurel-dark-small.ca8798b3.svg"
            alt=""
          />
          <span>{item.rank}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="ranking">
      <div className="ranking-title">
        <h1>BẢNG XẾP HẠNG</h1>
        <h2>MISS COSMO TP.HCM</h2>
      </div>

      <div className="search-box">
        <i className="ri-search-line search-icon"></i>
        <input
          type="text"
          placeholder="Tìm kiếm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="top-three">
        {filterData(top3).map((item, index) =>
          renderCard(
            item,
            `top-card ${index === 1 ? "top-center" : "top-side"}`
          )
        )}
      </div>

      <div className="ranking-list">
        {filterData(others).map((item) => renderCard(item))}
      </div>

      {selectedItem && selectedPackage && (
        <div className="payment-overlay">
          <div className="payment-modal">
            <button className="close-btn" onClick={closePayment}>
              ×
            </button>

            <div className="payment-left">
              <h2>Bình chọn</h2>

              <div className="contestant-info">
                <img src={selectedItem.image} alt={selectedItem.name} />
                <div>
                  <h3>{selectedItem.name}</h3>
                  <p>Số báo danh: {selectedItem.sbd}</p>
                  <p>Sự kiện Best Profile Picture</p>
                </div>
              </div>

              <div className="vote-grid">
                {votePackages.map((pack) => (
                  <div
                    className={`vote-card ${
                      selectedPackage.point === pack.point ? "active" : ""
                    }`}
                    key={pack.point}
                    onClick={() => setSelectedPackage(pack)}
                  >
                    <h4>{pack.label}</h4>
                    <p>{pack.price}</p>
                  </div>
                ))}
              </div>

              <div className="total">
                <span>Thành tiền (Đã bao gồm VAT 10%)</span>
                <b>{selectedPackage.price}</b>
              </div>
            </div>

            <div className="payment-right">
              <h3>Hướng dẫn ❔</h3>

              <div className="method-box">
                <h2>Phương thức thanh toán</h2>

                <div
                  className={`method ${
                    paymentMethod === "bank" ? "active" : ""
                  }`}
                  onClick={() => setPaymentMethod("bank")}
                >
                  <span>
                    <i className="ri-bank-card-line"></i>
                  </span>
                  <p>Chuyển khoản Ngân Hàng</p>
                  {paymentMethod === "bank" && <b>✓</b>}
                </div>

                <div
                  className={`method ${
                    paymentMethod === "zalopay" ? "active" : ""
                  }`}
                  onClick={() => setPaymentMethod("zalopay")}
                >
                  <img
                    src="https://simg.zalopay.com.vn/zlp-website/assets/new_logo_6c5db2d21b.svg"
                    alt="ZaloPay"
                  />
                  <p>Ví điện tử ZaloPay</p>
                  {paymentMethod === "zalopay" && <b>✓</b>}
                </div>

                <div
                  className={`method ${
                    paymentMethod === "card" ? "active" : ""
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <span>
                    <i className="ri-visa-line"></i>
                  </span>
                  <p>Thẻ tín dụng</p>
                  {paymentMethod === "card" && <b>✓</b>}
                </div>
              </div>

              <p className="agree">
                ☑ Bằng việc thanh toán, tôi đồng ý với các nội dung trong
                <b>
                  {" "}
                  Điều khoản sử dụng, Chính sách đổi trả và hoàn tiền, Chính
                  sách quyền riêng tư.
                </b>
              </p>

              <button className="pay-btn" onClick={handlePayment}>
                Thanh toán →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}