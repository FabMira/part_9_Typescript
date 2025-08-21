import { v1 as uuid } from "uuid";
import patientsData from "../data/patients_data.json";
import { Patient, PatientWOSsn, NewPatient } from "../types";

const id = uuid();
const patientes: Patient[] = patientsData;

const getAllPatients = (): PatientWOSsn[] => {
  return patientes.map(({ ssn, ...rest }) => {
    return rest;
  });
};

const addPatient = (patient: NewPatient): Patient => {
  const newPatient: Patient = {
    id,
    ...patient,
  };
  patientes.push(newPatient);
  return newPatient;
};

export default {
  getAllPatients,
  addPatient,
};
