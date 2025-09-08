import { useEffect, useState } from "react";
import { Male, Female } from "@mui/icons-material";

import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import { Diagnosis, Patient } from "../../types";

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
          <div>
            <h3>entries</h3>
            {patient.entries.length === 0 ? (
              <p>No entries found</p>
            ) : (
              patient.entries.map((entry) => {
                return (
                  <div key={entry.id}>
                    <p>
                      {entry.date} {entry.description}
                    </p>
                    <ul>
                      {entry.diagnosisCodes &&
                        entry.diagnosisCodes.map((code) => (
                          <li key={code}>
                            {code} -{" "}
                            {diagnoses.find((d) => d.code === code)?.name}
                          </li>
                        ))}
                    </ul>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : (
        <p>Loading patient information...</p>
      )}
    </div>
  );
};

export default PatientInfoPage;
