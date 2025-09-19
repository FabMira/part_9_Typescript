import React, { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";
import { HealthCheckRating } from "../../types";

type EntryType = "HealthCheck" | "Hospital" | "OccupationalHealthcare";

interface BaseEntryFormData {
  type: EntryType;
  date: string;
  description: string;
  specialist: string;
  diagnosisCodes?: string[];
}

interface HealthCheckEntryFormData extends BaseEntryFormData {
  type: "HealthCheck";
  healthCheckRating: HealthCheckRating;
}

interface HospitalEntryFormData extends BaseEntryFormData {
  type: "Hospital";
  discharge: {
    date: string;
    criteria: string;
  };
}

interface OccupationalHealthcareEntryFormData extends BaseEntryFormData {
  type: "OccupationalHealthcare";
  employerName: string;
  sickLeave?: {
    startDate: string;
    endDate: string;
  };
}

type EntryFormData =
  | HealthCheckEntryFormData
  | HospitalEntryFormData
  | OccupationalHealthcareEntryFormData;

interface AddEntryFormProps {
  onSubmit: (entry: EntryFormData) => void;
  onCancel: () => void;
}

const AddEntryForm = ({ onSubmit, onCancel }: AddEntryFormProps) => {
  const [entryType, setEntryType] = useState<EntryType>("HealthCheck");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");

  // HealthCheck specific fields
  const [healthCheckRating, setHealthCheckRating] = useState("");

  // Hospital specific fields
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");

  // OccupationalHealthcare specific fields
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStartDate, setSickLeaveStartDate] = useState("");
  const [sickLeaveEndDate, setSickLeaveEndDate] = useState("");

  const handleTypeChange = (event: SelectChangeEvent) => {
    setEntryType(event.target.value as EntryType);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const baseEntry = {
      date,
      description,
      specialist,
      diagnosisCodes: diagnosisCodes
        .split(",")
        .map((code) => code.trim())
        .filter((code) => code.length > 0),
    };

    let entry: EntryFormData;

    switch (entryType) {
      case "HealthCheck":
        entry = {
          ...baseEntry,
          type: "HealthCheck",
          healthCheckRating: Number(healthCheckRating) as HealthCheckRating,
        };
        break;
      case "Hospital":
        entry = {
          ...baseEntry,
          type: "Hospital",
          discharge: {
            date: dischargeDate,
            criteria: dischargeCriteria,
          },
        };
        break;
      case "OccupationalHealthcare":
        entry = {
          ...baseEntry,
          type: "OccupationalHealthcare",
          employerName,
          ...(sickLeaveStartDate &&
            sickLeaveEndDate && {
              sickLeave: {
                startDate: sickLeaveStartDate,
                endDate: sickLeaveEndDate,
              },
            }),
        };
        break;
      default:
        throw new Error(`Unhandled entry type: ${entryType}`);
    }

    onSubmit(entry);
  };

  const renderTypeSpecificFields = () => {
    switch (entryType) {
      case "HealthCheck":
        return (
          <TextField
            fullWidth
            label="Health Check Rating (0-3)"
            value={healthCheckRating}
            onChange={(e) => setHealthCheckRating(e.target.value)}
            margin="normal"
            placeholder="0 = Healthy, 1 = Low Risk, 2 = High Risk, 3 = Critical Risk"
          />
        );
      case "Hospital":
        return (
          <>
            <TextField
              fullWidth
              label="Discharge Date"
              value={dischargeDate}
              onChange={(e) => setDischargeDate(e.target.value)}
              margin="normal"
              placeholder="2024-01-01"
            />
            <TextField
              fullWidth
              label="Discharge Criteria"
              value={dischargeCriteria}
              onChange={(e) => setDischargeCriteria(e.target.value)}
              margin="normal"
              placeholder="Patient recovered and meets discharge criteria"
            />
          </>
        );
      case "OccupationalHealthcare":
        return (
          <>
            <TextField
              fullWidth
              label="Employer Name"
              value={employerName}
              onChange={(e) => setEmployerName(e.target.value)}
              margin="normal"
              placeholder="Company Name"
            />
            <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
              Sick Leave (Optional)
            </Typography>
            <TextField
              fullWidth
              label="Sick Leave Start Date"
              value={sickLeaveStartDate}
              onChange={(e) => setSickLeaveStartDate(e.target.value)}
              margin="normal"
              placeholder="2024-01-01"
            />
            <TextField
              fullWidth
              label="Sick Leave End Date"
              value={sickLeaveEndDate}
              onChange={(e) => setSickLeaveEndDate(e.target.value)}
              margin="normal"
              placeholder="2024-01-07"
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Card
      sx={{
        border: "2px dashed #ccc",
        marginBottom: 2,
        backgroundColor: "#fafafa",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          New {entryType} Entry
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <FormControl fullWidth margin="normal">
            <InputLabel>Entry Type</InputLabel>
            <Select
              value={entryType}
              label="Entry Type"
              onChange={handleTypeChange}
            >
              <MenuItem value="HealthCheck">Health Check</MenuItem>
              <MenuItem value="Hospital">Hospital</MenuItem>
              <MenuItem value="OccupationalHealthcare">
                Occupational Healthcare
              </MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            margin="normal"
            placeholder="2024-01-01"
          />

          <TextField
            fullWidth
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Specialist"
            value={specialist}
            onChange={(e) => setSpecialist(e.target.value)}
            margin="normal"
          />

          {renderTypeSpecificFields()}

          <TextField
            fullWidth
            label="Diagnosis Codes (comma separated)"
            value={diagnosisCodes}
            onChange={(e) => setDiagnosisCodes(e.target.value)}
            margin="normal"
            placeholder="e.g. M24.2, M51.2"
            helperText="Optional: Enter diagnosis codes separated by commas"
          />

          <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              Add Entry
            </Button>
            <Button variant="outlined" color="secondary" onClick={onCancel}>
              Cancel
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AddEntryForm;
