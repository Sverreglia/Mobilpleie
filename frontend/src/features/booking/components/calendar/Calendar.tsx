import { useState } from "react";
import styles from "./calendar.module.css";

interface CalendarProps {
  onChange: (date: string) => void;
}

export default function Calendar({ onChange }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  // Lager tidspunkt fra 08:00 til 15:30, med 30 minutters mellomrom
  const timeSlots = Array.from({ length: 16 }, (_, index) => {
    const totalMinutes = 8 * 60 + index * 30;

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  });

  // Kjøres når brukeren velger en dato
  function handleDateChange(date: string) {
    // Hvis datoen tømmes
    if (!date) {
      setSelectedDate("");
      setSelectedTime("");
      onChange("");
      return;
    }

    // Sjekker hvilken ukedag datoen er
    const day = new Date(`${date}T12:00:00`).getDay();

    // 0 = søndag, 6 = lørdag
    if (day === 0 || day === 6) {
      setSelectedDate("");
      setSelectedTime("");
      onChange("");
      return;
    }

    // Lagrer valgt dato og nullstiller tidspunkt
    setSelectedDate(date);
    setSelectedTime("");

    // Forteller OrderForm at dato/tid ikke er komplett ennå
    onChange("");
  }

  // Kjøres når brukeren velger et tidspunkt
  function handleTimeChange(time: string) {
    setSelectedTime(time);

    // Sender dato og tidspunkt samlet til OrderForm
    onChange(`${selectedDate}T${time}`);
  }

  return (
    <div className={styles.container}>
      <h2>Velg dato</h2>
      <label htmlFor="appointment-date">
        <input
        placeholder="Velg dato"
        type="date"
        value={selectedDate}
        min={new Date().toLocaleDateString("en-CA")}
        onChange={(e) => handleDateChange(e.target.value)}
      />
      </label>
      

      {selectedDate && (
        <>
          <h3>Velg tidspunkt</h3>

          <div className={styles.timeContainer}>
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                className={
                  selectedTime === time
                    ? styles.selected
                    : styles.timeButton
                }
                onClick={() => handleTimeChange(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}