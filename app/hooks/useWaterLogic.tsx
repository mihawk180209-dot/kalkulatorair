import { useState, useMemo } from "react";

export type FormData = {
  weight: number;
  age: number;
  sex: string;
  activity: string;
  climate: string;
  wakeTime: string;
  bedTime: string;
  glassSize: number;
};

export const useWaterLogic = () => {
  const [formData, setFormData] = useState<FormData>({
    weight: 80,
    age: 15,
    sex: "male",
    activity: "moderate",
    climate: "normal",
    wakeTime: "07:00",
    bedTime: "23:00",
    glassSize: 250,
  });

  const handleChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const result = useMemo(() => {
    const { weight, age, sex, activity, climate, wakeTime, bedTime, glassSize } = formData;

    let baseFactor = 32;
    if (age > 55) baseFactor = 30;
    if (age < 17) baseFactor = 35;
    if (sex === "male") baseFactor *= 1.05;

    let totalMl = weight * baseFactor;

    const actFactors: Record<string, number> = {
      sedentary: 1,
      light: 1.1,
      moderate: 1.25,
      active: 1.4,
      extreme: 1.6,
    };
    totalMl *= actFactors[activity] || 1;

    if (climate === "hot") totalMl += 500;

    totalMl = Math.round(totalMl);
    const totalLiters = (totalMl / 1000).toFixed(2);
    const totalGlasses = Math.ceil(totalMl / glassSize);

    const getMinutes = (timeStr: string) => {
      const [h, m] = timeStr.split(":").map(Number);
      return h * 60 + m;
    };

    let startMin = getMinutes(wakeTime);
    let endMin = getMinutes(bedTime);
    if (endMin < startMin) endMin += 24 * 60;

    const awakeDuration = endMin - startMin;
    const interval = Math.floor(awakeDuration / totalGlasses);

    const schedule = [];
    for (let i = 0; i < totalGlasses; i++) {
      let timeMin = startMin + i * interval;
      if (timeMin >= 24 * 60) timeMin -= 24 * 60;
      const h = Math.floor(timeMin / 60);
      const m = timeMin % 60;
      const timeString = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
      schedule.push({ time: timeString, glass: i + 1 });
    }

    return { totalMl, totalLiters, totalGlasses, schedule, interval };
  }, [formData]);

  return { formData, handleChange, result };
};