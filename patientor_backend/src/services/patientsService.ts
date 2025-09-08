import { v1 as uuid } from "uuid";
import patientsData from "../data/patients_data";
import { Patient, PatientWOSsn, NewPatient } from "../types";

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

export default {
  getAllPatients,
  addPatient,
  getPatient,
};
