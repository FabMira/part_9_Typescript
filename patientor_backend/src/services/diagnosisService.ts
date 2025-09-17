import diagnoseData from "../data/diagnoses_data";
import { Diagnosis } from "../types";

const diagnoses: Diagnosis[] = diagnoseData;

const getAllDiagnoses = (): Diagnosis[] => {
  return diagnoses;
};

export default {
  getAllDiagnoses,
};
