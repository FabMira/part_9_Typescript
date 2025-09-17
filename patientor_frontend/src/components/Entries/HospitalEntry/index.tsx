import { Diagnosis, Patient } from "../../../types";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

interface HospitalEntryProps {
  patient: Patient;
  diagnoses: Diagnosis[];
}

const HospitalEntry = ({ patient, diagnoses }: HospitalEntryProps) => {
  return (
    <div>
      {patient.entries.map((entry) => {
        return (
          <div key={entry.id} className="entry-card">
            <p>
              {entry.date} <LocalHospitalIcon />
            </p>
            <p>{entry.description}</p>
            <ul>
              {entry.diagnosisCodes &&
                entry.diagnosisCodes.map((code) => (
                  <li key={code}>
                    {code} - {diagnoses.find((d) => d.code === code)?.name}
                  </li>
                ))}
            </ul>
            <p>
              Diagnose by: <b>{entry.specialist}</b>
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default HospitalEntry;
