import { v1 as uuid } from "uuid";
import patientsData from "../data/patients_data";
import { Patient, PatientWOSsn, NewPatient } from "../types";

const patientes: Patient[] = patientsData;

const getAllPatients = (): PatientWOSsn[] => {
  return patientes.map(({ ssn: _ssn, ...rest }) => {
    return rest;
  });
};

const addPatient = (patient: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...patient,
  };
  patientes.push(newPatient);
  return newPatient;
};

const getPatient = (id: string): Patient | undefined => {
  const patient = patientes.find((p) => p.id === id);
  return patient;
};

export default {
  getAllPatients,
  addPatient,
  getPatient,
};
