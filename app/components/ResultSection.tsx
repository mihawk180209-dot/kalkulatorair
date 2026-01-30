import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ResultSectionProps {
  result: any;
  glassSize: number;
  age: number;
  activity: string;
}

export default function ResultSection({
  result,
  glassSize,
  age,
  activity,
}: ResultSectionProps) {
  const [activeTab, setActiveTab] = useState("schedule");

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="card"
    >
      <div className="result-hero">
        <div
          style={{ fontSize: "0.85rem", fontWeight: 800, letterSpacing: "1px" }}
        >
          TARGET HARIAN
        </div>
        <div className="big-number">
          {result.totalLiters} <span style={{ fontSize: "1.5rem" }}>L</span>
        </div>
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            marginTop: 10,
          }}
        >
          <div className="stat-pill">≈ {result.totalMl} ml</div>
          <div className="stat-pill">{result.totalGlasses} Gelas</div>
        </div>
      </div>

      <div className="tabs">
        {["schedule", "visual", "info"].map((tab) => (
          <div
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </div>
        ))}
      </div>

      <div style={{ minHeight: "350px" }}>
        <AnimatePresence mode="wait">
          {activeTab === "schedule" && (
            <motion.div
              key="sch"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="timeline">
                {result.schedule.map((item: any, idx: number) => (
                  <div key={idx} className="time-item">
                    <div className="time-val">{item.time}</div>
                    <div style={{ fontSize: "0.9rem", opacity: 0.8 }}>
                      Gelas ke-{item.glass} ({glassSize}ml)
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "visual" && (
            <motion.div
              key="vis"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-grid"
            >
              {Array.from({ length: result.totalGlasses }).map((_, i) => (
                <div key={i} className="glass-icon">
                  <div className="glass-fill" style={{ height: "75%" }}></div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "info" && (
            <motion.div
              key="inf"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ul className="info-list">
                <li>
                  <span>💧</span>
                  <span>
                    Rumus dasar: Watson Formula disesuaikan usia (Base{" "}
                    {age < 17 ? "35" : "32"} ml/kg).
                  </span>
                </li>
                <li>
                  <span>🏃</span>
                  <span>
                    Faktor aktivitas ({activity}) meningkatkan kebutuhan hidrasi
                    seluler.
                  </span>
                </li>
                <li>
                  <span>☀️</span>
                  <span>
                    Cuaca panas menambah kompensasi cairan sebesar 500ml.
                  </span>
                </li>
                <li>
                  <span>✅</span>
                  <span>Jadwal diatur merata agar ginjal tidak terbebani.</span>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
