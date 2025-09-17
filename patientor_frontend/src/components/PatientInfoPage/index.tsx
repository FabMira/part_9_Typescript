import { useEffect, useState } from "react";
import { Male, Female } from "@mui/icons-material";

import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import { Diagnosis, Patient } from "../../types";
import HospitalEntry from "../Entries/HospitalEntry";
import HealthcheckEntry from "../Entries/HealthcheckEntry";
import OccupationalHealthCareEntry from "../Entries/OccupationalHealthCareEntry";
import "./PatientInfoPage.css";

interface Props {
  patientId: string;
}

const PatientInfoPage = ({ patientId }: Props) => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

  useEffect(() => {
    const fetchPatient = async () => {
      const patient = await patientService.getPatient(patientId);
      setPatient(patient);
    };
    void fetchPatient();
  }, [patientId]);

  useEffect(() => {
    const fetchDiagnoses = async () => {
      const diagnoses = await diagnosesService.getAll();
      console.log(diagnoses);
      setDiagnoses(diagnoses);
    };
    void fetchDiagnoses();
  }, []);

  const assertNever = (value: never): never => {
    throw new Error(
      `Unhandled discriminated union member: ${JSON.stringify(value)}`
    );
  };

  return (
    <div>
      {patient ? (
        <div>
          <h2>
            {patient.name}{" "}
            {patient.gender === "male" ? (
              <Male />
            ) : patient.gender === "female" ? (
              <Female />
            ) : null}
          </h2>
          <p>SSN: {patient.ssn}</p>
          <p>Occupation: {patient.occupation}</p>
          {/* Add more patient details as needed */}
          <h3>entries</h3>
          {patient.entries.length === 0 ? (
            <p>No entries found</p>
          ) : (
            <div>
              {patient.entries.map((entry) => {
                switch (entry.type) {
                  case "Hospital":
                    return (
                      <HospitalEntry
                        key={entry.id}
                        patient={patient}
                        diagnoses={diagnoses}
                      />
                    );
                  case "HealthCheck":
                    return (
                      <HealthcheckEntry
                        key={entry.id}
                        entries={[entry]}
                        diagnoses={diagnoses}
                      />
                    );
                  case "OccupationalHealthcare":
                    return (
                      <OccupationalHealthCareEntry
                        key={entry.id}
                        entries={[entry]}
                        diagnoses={diagnoses}
                      />
                    );
                  default:
                    return assertNever(entry);
                }
              })}
            </div>
          )}
        </div>
      ) : (
        <p>Loading patient information...</p>
      )}
    </div>
  );
};

export default PatientInfoPage;
