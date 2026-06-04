import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Footer from "./Footer";

export default function ContestantDetail() {
  const location = useLocation();
  const navigate = useNavigate();

  const contestant = location.state;

  if (!contestant) {
    return (
      <div>
        <h2>Không tìm thấy thí sinh</h2>
        <button onClick={() => navigate("/")}>
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="contestant-detail">
      <button onClick={() => navigate(-1)}>
        ← Quay lại
      </button>

      <img
        src={contestant.image}
        alt={contestant.name}
        style={{
          width: "350px",
          borderRadius: "20px",
        }}
      />

      <h1>{contestant.name}</h1>

      <h2>SBD: {contestant.sbd}</h2>

      <h3>
        Tổng điểm:{" "}
        {contestant.votes.toLocaleString("en-US")}
      </h3>

      <h3>Hạng: {contestant.rank}</h3>
      <Footer />
    </div>
  );
}