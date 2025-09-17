import { Diagnosis } from "../../../types";
import type { HealthCheckEntry } from "../../../types";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

interface HealthCheckEntryProps {
  entries: HealthCheckEntry[];
  diagnoses: Diagnosis[];
}

const HealthCheckEntry = ({ entries, diagnoses }: HealthCheckEntryProps) => {
  return (
    <div>
      {entries.map((entry) => (
        <div key={entry.id} className="entry-card">
          <p>
            {entry.date} <FavoriteBorderIcon />
          </p>
          <p>{entry.description}</p>
          {/* Heart icon color system for healthCheckRating */}
          <div>
            {(() => {
              switch (entry.healthCheckRating) {
                case 0:
                  return (
                    <FavoriteIcon
                      style={{ color: "green" }}
                      titleAccess="Healthy"
                    />
                  );
                case 1:
                  return (
                    <FavoriteIcon
                      style={{ color: "yellow" }}
                      titleAccess="Low Risk"
                    />
                  );
                case 2:
                  return (
                    <FavoriteIcon
                      style={{ color: "orange" }}
                      titleAccess="High Risk"
                    />
                  );
                case 3:
                  return (
                    <FavoriteIcon
                      style={{ color: "red" }}
                      titleAccess="Critical Risk"
                    />
                  );
                default:
                  return (
                    <FavoriteIcon
                      style={{ color: "grey" }}
                      titleAccess="Unknown"
                    />
                  );
              }
            })()}
          </div>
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

export default HealthCheckEntry;
