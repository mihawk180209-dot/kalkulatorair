import React from "react";
import { motion } from "framer-motion";
import { Icons } from "./Icons";
import { FormData } from "../hooks/useWaterLogic";

interface FormSectionProps {
  data: FormData;
  onChange: (field: keyof FormData, value: any) => void;
}

export default function FormSection({ data, onChange }: FormSectionProps) {
  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="card"
    >
      <div className="card-header">
        <Icons.Drop /> Data Personal
      </div>

      {/* Berat & Usia */}
      <div className="form-group">
        <label className="label">Berat Badan (kg) & Usia</label>
        <div className="input-row">
          <input
            type="number"
            value={data.weight}
            onChange={(e) => onChange("weight", Number(e.target.value))}
            className="input"
            placeholder="BB"
          />
          <input
            type="number"
            value={data.age}
            onChange={(e) => onChange("age", Number(e.target.value))}
            className="input"
            placeholder="Usia"
          />
        </div>
      </div>

      {/* Jenis Kelamin */}
      <div className="form-group">
        <label className="label">Jenis Kelamin</label>
        <select
          value={data.sex}
          onChange={(e) => onChange("sex", e.target.value)}
          className="input"
        >
          <option value="male">Laki-laki</option>
          <option value="female">Perempuan</option>
        </select>
      </div>

      {/* Aktivitas */}
      <div className="form-group">
        <label className="label">Tingkat Aktivitas</label>
        <select
          value={data.activity}
          onChange={(e) => onChange("activity", e.target.value)}
          className="input"
        >
          <option value="sedentary">Sedentary (Jarang gerak)</option>
          <option value="light">Ringan (Olahraga 1-2x/minggu)</option>
          <option value="moderate">Sedang (Olahraga 3-5x/minggu)</option>
          <option value="active">Aktif (Olahraga tiap hari)</option>
          <option value="extreme">Ekstrem (Atlet/Pekerja Fisik)</option>
        </select>
      </div>

      {/* Cuaca */}
      <div className="form-group">
        <label className="label">Cuaca</label>
        <select
          value={data.climate}
          onChange={(e) => onChange("climate", e.target.value)}
          className="input"
        >
          <option value="normal">Normal (Indoor/AC)</option>
          <option value="hot">Panas (Outdoor/Lembap)</option>
        </select>
      </div>

      <div className="card-header" style={{ marginTop: 30 }}>
        <Icons.Clock /> Rutinitas
      </div>

      {/* Waktu */}
      <div className="input-row">
        <div style={{ flex: 1 }}>
          <label className="label">Bangun</label>
          <input
            type="time"
            value={data.wakeTime}
            onChange={(e) => onChange("wakeTime", e.target.value)}
            className="input"
          />
        </div>
        <div style={{ flex: 1 }}>
          <label className="label">Tidur</label>
          <input
            type="time"
            value={data.bedTime}
            onChange={(e) => onChange("bedTime", e.target.value)}
            className="input"
          />
        </div>
      </div>
    </motion.div>
  );
}
