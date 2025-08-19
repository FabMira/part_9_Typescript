import patientsData from "../data/patients_data.json";
import { Patient, PatientWOSsn } from "../types";

const patientes: Patient[] = patientsData;

const getAllPatients = (): PatientWOSsn[] => {
  return patientes.map(({ ssn, ...rest }) => {
    return rest;
  });
};

export default {
  getAllPatients,
};
