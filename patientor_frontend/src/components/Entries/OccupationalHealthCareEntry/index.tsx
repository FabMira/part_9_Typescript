import { OccupationalHealthcareEntry, Diagnosis } from "../../../types";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";

interface OccupationalHealthCareEntryProps {
  entries: OccupationalHealthcareEntry[];
  diagnoses: Diagnosis[];
}

const OccupationalHealthCareEntry = ({
  entries,
  diagnoses,
}: OccupationalHealthCareEntryProps) => {
  return (
    <div>
      {entries.map((entry) => (
        <div key={entry.id} className="entry-card">
          <p>
            {entry.date} <MedicalInformationIcon /> <b>{entry.employerName}</b>
          </p>
          <p>{entry.description}</p>
          {entry.sickLeave && (
            <p>
              Sick leave: {entry.sickLeave.startDate} -{" "}
              {entry.sickLeave.endDate}
            </p>
          )}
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
      ))}
    </div>
  );
};

export default OccupationalHealthCareEntry;
