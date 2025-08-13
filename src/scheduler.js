import { useEffect, useState } from "react";

export const Scheduler = () => {
  const [clock, setClock] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const timeToMinutes = (timeStr) => {
    const [h, m] = timeStr.split(":").map(Number);
    console.log(h, m);
    return h * 60 + m;
  };

  const addEvent = (e) => {
    e.preventDefault();
    if (!start || !end) return alert("Enter both start and end time");

    const startMin = timeToMinutes(start);
    const endMin = timeToMinutes(end);

    if (endMin <= startMin) {
      alert("End time must be after start time");
      return;
    }

    const newEvent = { id: Date.now(), start: startMin, end: endMin };

    const foundConflicts = events.filter(
      (ev) => startMin < ev.end && ev.start < endMin
    );

    if (foundConflicts.length) {
      setConflicts(foundConflicts);
    } else {
      setConflicts([]);
    }

    setEvents((prev) => [...prev, newEvent]);
    setStart("");
    setEnd("");
  };

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h2>Scheduler with Conflict Detection</h2>

      {/* Live Clock */}
      <h3>Current Time: {clock.getDate()}-{clock.getMonth()}-{clock.getFullYear()} /{clock.toLocaleTimeString()}</h3>

      {/* Event Form */}
      <form onSubmit={addEvent}>
        <label>
          Start Time:{" "}
          <input
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>
        <label>
          End Time:{" "}
          <input
            type="time"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </label>
        <button type="submit">Add Event</button>
      </form>

      {/* All Events */}
      <h3>Scheduled Events:</h3>
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            {Math.floor(e.start / 60)
              .toString()
              .padStart(2, "0")}
            :
            {(e.start % 60).toString().padStart(2, "0")} -{" "}
            {Math.floor(e.end / 60)
              .toString()
              .padStart(2, "0")}
            :
            {(e.end % 60).toString().padStart(2, "0")}
          </li>
        ))}
      </ul>

      {/* Conflicts */}
      {conflicts.length > 0 && (
        <>
          <h3 style={{ color: "red" }}>Conflicting Events:</h3>
          <ul>
            {conflicts.map((c) => (
              <li key={c.id}>
                {Math.floor(c.start / 60)
                  .toString()
                  .padStart(2, "0")}
                :
                {(c.start % 60).toString().padStart(2, "0")} -{" "}
                {Math.floor(c.end / 60)
                  .toString()
                  .padStart(2, "0")}
                :
                {(c.end % 60).toString().padStart(2, "0")}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
