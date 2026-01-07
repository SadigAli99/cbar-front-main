// hooks/useSelectedDates.ts
import { useEffect, useState } from 'react';

export function useSelectedDates<T extends { date: string }>(data: T[]) {
  const [selectedDates, setSelectedDates] = useState<string[]>([]);

  useEffect(() => {
    const allDates = data
      .map((item) => item.date)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    if (allDates.length) {
      setSelectedDates([allDates[allDates.length - 1]]); // ən son tarixi seç
    }
  }, [data]);

  const toggleDate = (isoDate: string) => {
    const exists = data.some((item) => item.date === isoDate);
    if (!exists) return;

    setSelectedDates((prev) =>
      prev.includes(isoDate) ? prev.filter((d) => d !== isoDate) : [...prev, isoDate],
    );
  };

  return { selectedDates, setSelectedDates, toggleDate };
}
