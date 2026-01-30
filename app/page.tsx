"use client";

import React, { useState } from "react";
import { Icons } from "./components/Icons"; // Sesuaikan path
import FormSection from "./components/FormSection"; // Sesuaikan path
import ResultSection from "./components/ResultSection"; // Sesuaikan path
import { useWaterLogic } from "./hooks/useWaterLogic"; // Sesuaikan path

export default function WaterCalculatorNext() {
  const [theme, setTheme] = useState("dark");
  const { formData, handleChange, result } = useWaterLogic();

  return (
    <div className={`w-root ${theme}`}>
      {/* GLOBAL STYLES - Paste seluruh isi style jsx global di sini seperti aslinya */}
      <style jsx global>{`
        :root {
          --primary: #0ea5e9;
          --secondary: #6366f1;
          --bg-dark: #0f172a;
          --bg-light: #f8fafc;
          --text-dark: #f1f5f9;
          --text-light: #1e293b;
          --card-dark: rgba(30, 41, 59, 0.7);
          --card-light: rgba(255, 255, 255, 0.8);
          --input-bg-dark: #1e293b;
          --input-bg-light: #ffffff;
        }
        .w-root {
          min-height: 100vh;
          transition: background 0.3s ease;
          font-family:
            "Inter",
            system-ui,
            -apple-system,
            sans-serif;
        }
        .w-root.dark {
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
          color: var(--text-dark);
        }
        .w-root.light {
          background: linear-gradient(135deg, #e0f2fe 0%, #eff6ff 100%);
          color: var(--text-light);
        }
        .w-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 32px 20px;
        }
        .w-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 20px;
        }
        .w-title h1 {
          margin: 0;
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(to right, #38bdf8, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .btn {
          cursor: pointer;
          border: none;
          padding: 10px 16px;
          border-radius: 12px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: 0.2s;
        }
        .btn-ghost {
          background: rgba(148, 163, 184, 0.1);
          color: inherit;
          border: 1px solid rgba(148, 163, 184, 0.2);
        }
        .main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        @media (min-width: 1024px) {
          .main-grid {
            grid-template-columns: 380px 1fr;
          }
        }
        .card {
          background: var(--card-dark);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 24px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }
        .w-root.light .card {
          background: var(--card-light);
          border: 1px solid rgba(0, 0, 0, 0.05);
          color: var(--text-light);
        }
        .card-header {
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.15);
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .form-group {
          margin-bottom: 16px;
        }
        .label {
          display: block;
          font-size: 0.85rem;
          margin-bottom: 8px;
          opacity: 0.8;
          font-weight: 600;
        }
        .input-row {
          display: flex;
          gap: 10px;
        }
        .input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid rgba(148, 163, 184, 0.3);
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .dark .input {
          background-color: var(--input-bg-dark);
          color: #ffffff;
        }
        .dark .input option {
          background-color: var(--bg-dark);
          color: #ffffff;
        }
        .light .input {
          background-color: var(--input-bg-light);
          color: var(--text-light);
        }
        .light .input option {
          background-color: #ffffff;
          color: var(--text-light);
        }
        .input:focus {
          border-color: var(--primary);
        }
        .result-hero {
          text-align: center;
          padding: 20px 0;
        }
        .big-number {
          font-size: 3.5rem;
          font-weight: 800;
          background: linear-gradient(to bottom, #38bdf8, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .stat-pill {
          background: rgba(148, 163, 184, 0.1);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .tabs {
          display: flex;
          gap: 4px;
          background: rgba(0, 0, 0, 0.1);
          padding: 4px;
          border-radius: 12px;
          margin-bottom: 24px;
        }
        .tab {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          text-align: center;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 700;
          transition: 0.2s;
          opacity: 0.6;
        }
        .tab.active {
          background: var(--bg-dark);
          color: white;
          opacity: 1;
        }
        .w-root.light .tab.active {
          background: white;
          color: var(--primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .timeline {
          position: relative;
          padding-left: 24px;
          border-left: 2px solid rgba(148, 163, 184, 0.2);
        }
        .time-item {
          position: relative;
          margin-bottom: 24px;
          padding-left: 16px;
        }
        .time-item::before {
          content: "";
          position: absolute;
          left: -33px;
          top: 4px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--primary);
          border: 3px solid var(--bg-dark);
        }
        .w-root.light .time-item::before {
          border-color: #ffffff;
        }
        .time-val {
          font-weight: 800;
          color: var(--primary);
          font-size: 1.1rem;
        }
        .glass-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
        }
        .glass-icon {
          width: 40px;
          height: 50px;
          border-radius: 4px 4px 12px 12px;
          border: 2px solid rgba(148, 163, 184, 0.3);
          position: relative;
          overflow: hidden;
          background: rgba(148, 163, 184, 0.05);
        }
        .glass-fill {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, #0ea5e9, #38bdf8);
        }
        .info-list {
          list-style: none;
          padding: 0;
        }
        .info-list li {
          margin-bottom: 12px;
          font-size: 0.95rem;
          opacity: 0.9;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
      `}</style>

      <div className="w-container">
        <header className="w-header">
          <div className="w-title">
            <h1>Kalkulator Air SMK Dipo</h1>
            <p style={{ opacity: 0.7, fontWeight: 500 }}>
              Personalized Hydration & Schedule Optimizer
            </p>
          </div>
          <button
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            className="btn btn-ghost"
          >
            {theme === "dark" ? <Icons.Sun /> : <Icons.Moon />}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </header>

        <div className="main-grid">
          {/* BAGIAN KIRI: INPUT */}
          <section>
            <FormSection data={formData} onChange={handleChange} />
          </section>

          {/* BAGIAN KANAN: HASIL */}
          <section>
            <ResultSection
              result={result}
              glassSize={formData.glassSize}
              age={formData.age}
              activity={formData.activity}
            />
          </section>
        </div>

        <footer
          style={{
            marginTop: 40,
            textAlign: "center",
            opacity: 0.5,
            fontSize: "0.8rem",
          }}
        >
          OSIS SMK Dipo 1 &copy; 2026 | Dibuat untuk Kesehatan Siswa
        </footer>
      </div>
    </div>
  );
}
