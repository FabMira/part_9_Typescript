import React from "react";
import axios from "axios";
import { useEffect } from "react";
import diariesService from "./services/diaries";
import type { NonSensitiveDiaryEntry, NewDiaryEntry } from "./types";
import DiaryEntryList from "./components/diary_entry_list";
import NewEntry from "./components/new_entry";

const App = () => {
  const [errorMessage, setErrorMessage] = React.useState<string | "">("");
  const [diaryEntries, setDiaryEntries] = React.useState<
    NonSensitiveDiaryEntry[]
  >([]);

  useEffect(() => {
    const fetchDiaryEntries = async () => {
      const entries = await diariesService.getAll();
      setDiaryEntries(entries as NonSensitiveDiaryEntry[]);
    };
    void fetchDiaryEntries();
  }, [diaryEntries]);

  const addNewEntry = async (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const newEntry = Object.fromEntries(formData);
    try {
      await diariesService.create(newEntry as NewDiaryEntry);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data);
        setTimeout(() => {
          setErrorMessage("");
        }, 5000);
      } else {
        console.error(error);
      }
    }
  };

  return (
    <>
      <NewEntry errorMessage={errorMessage} handleSubmit={addNewEntry} />
      <DiaryEntryList entries={diaryEntries} />
    </>
  );
};

export default App;
