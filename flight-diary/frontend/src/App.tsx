import React from "react";
import { useEffect } from "react";
import diariesService from "./services/diaries";
import type { NonSensitiveDiaryEntry } from "./types";
import DiaryEntryList from "./components/diary_entry_list";

const App = () => {
  const [diaryEntries, setDiaryEntries] = React.useState<
    NonSensitiveDiaryEntry[]
  >([]);

  useEffect(() => {
    const fetchDiaryEntries = async () => {
      const entries = await diariesService.getAll();
      setDiaryEntries(entries as NonSensitiveDiaryEntry[]);
    };
    void fetchDiaryEntries();
  }, []);

  return (
    <>
      <DiaryEntryList entries={diaryEntries} />
    </>
  );
};

export default App;
