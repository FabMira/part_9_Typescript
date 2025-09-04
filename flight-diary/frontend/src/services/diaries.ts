import axios from "axios";
import type { NewDiaryEntry, NonSensitiveDiaryEntry } from "../types";

import { apiBaseUrl } from "../constants";

const getAll = async () => {
  const { data } = await axios.get<NonSensitiveDiaryEntry[]>(
    `${apiBaseUrl}/diaries`
  );
  return data;
};

const create = async (object: NewDiaryEntry) => {
  // try {
  const { data } = await axios.post<NewDiaryEntry>(
    `${apiBaseUrl}/diaries`,
    object
  );
  return data;
  // } catch (error) {
  //   if (axios.isAxiosError(error)) {
  //     return error.response?.data;
  //   } else {
  //     console.error(error);
  //   }
  // }
};

export default {
  getAll,
  create,
};
