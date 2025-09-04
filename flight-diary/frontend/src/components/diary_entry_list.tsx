import type { NonSensitiveDiaryEntry } from "../types";

const DiaryEntryList = ({ entries }: { entries: NonSensitiveDiaryEntry[] }) => {
  return (
    <div>
      <h2>Diary Entries</h2>
      <ul>
        {entries.map((entry) => (
          <div key={entry.id}>
            <h3>{entry.date}</h3>
            <p>{entry.weather}</p>
            <p>{entry.visibility}</p>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default DiaryEntryList;
