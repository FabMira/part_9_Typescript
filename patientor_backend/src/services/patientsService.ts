import { v1 as uuid } from "uuid";
import patientsData from "../data/patients_data";
import { Entry, Patient, PatientWOSsn, NewPatient } from "../types";

const patients: Patient[] = patientsData;

const getAllPatients = (): PatientWOSsn[] => {
  return patients.map(({ ssn: _ssn, ...rest }) => {
    return rest;
  });
};

const addPatient = (patient: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...patient,
  };
  patients.push(newPatient);
  return newPatient;
};

const getPatient = (id: string): Patient | undefined => {
  const patient = patients.find((p) => p.id === id);
  return patient;
};

const addEntry = (
  patientId: string,
  entry: Omit<Entry, "id">
): Entry | undefined => {
  const patient = patients.find((p) => p.id === patientId);
  if (!patient) return undefined;
  const newEntry = { ...entry, id: uuid() } as Entry;
  patient.entries.push(newEntry);
  return newEntry;
};

export default {
  addEntry,
  getAllPatients,
  addPatient,
  getPatient,
};
