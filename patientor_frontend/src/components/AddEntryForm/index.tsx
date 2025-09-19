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
  Slider,
  FormLabel,
  Chip,
  OutlinedInput,
} from "@mui/material";
import { HealthCheckRating, Diagnosis } from "../../types";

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
  diagnoses: Diagnosis[];
}

const AddEntryForm = ({ onSubmit, onCancel, diagnoses }: AddEntryFormProps) => {
  const [entryType, setEntryType] = useState<EntryType>("HealthCheck");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [selectedDiagnosisCodes, setSelectedDiagnosisCodes] = useState<
    string[]
  >([]);

  // HealthCheck specific fields
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy
  );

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

  const handleDiagnosisCodeChange = (
    event: SelectChangeEvent<typeof selectedDiagnosisCodes>
  ) => {
    const value = event.target.value;
    setSelectedDiagnosisCodes(
      typeof value === "string" ? value.split(",") : value
    );
  };

  const handleHealthCheckRatingChange = (
    _event: Event,
    newValue: number | number[]
  ) => {
    setHealthCheckRating(newValue as HealthCheckRating);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const baseEntry = {
      date,
      description,
      specialist,
      diagnosisCodes: selectedDiagnosisCodes,
    };

    let entry: EntryFormData;

    switch (entryType) {
      case "HealthCheck":
        entry = {
          ...baseEntry,
          type: "HealthCheck",
          healthCheckRating: healthCheckRating,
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
        const ratingLabels = {
          0: "Healthy",
          1: "Low Risk",
          2: "High Risk",
          3: "Critical Risk",
        };

        return (
          <Box sx={{ mt: 2, mb: 2, px: 2 }}>
            <FormLabel component="legend">Health Check Rating</FormLabel>
            <Box sx={{ mt: 3, mb: 2 }}>
              <Slider
                value={healthCheckRating}
                onChange={handleHealthCheckRatingChange}
                aria-labelledby="health-check-rating-slider"
                valueLabelDisplay="auto"
                valueLabelFormat={(value) =>
                  ratingLabels[value as keyof typeof ratingLabels]
                }
                step={1}
                marks={[
                  { value: 0, label: "Healthy" },
                  { value: 1, label: "Low" },
                  { value: 2, label: "High" },
                  { value: 3, label: "Critical" },
                ]}
                min={0}
                max={3}
                sx={{
                  mt: 2,
                  "& .MuiSlider-markLabel": {
                    fontSize: "0.75rem",
                  },
                }}
              />
            </Box>
          </Box>
        );
      case "Hospital":
        return (
          <>
            <TextField
              fullWidth
              label="Discharge Date"
              type="date"
              value={dischargeDate}
              onChange={(e) => setDischargeDate(e.target.value)}
              margin="normal"
              InputLabelProps={{ shrink: true }}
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
              type="date"
              value={sickLeaveStartDate}
              onChange={(e) => setSickLeaveStartDate(e.target.value)}
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="Sick Leave End Date"
              type="date"
              value={sickLeaveEndDate}
              onChange={(e) => setSickLeaveEndDate(e.target.value)}
              margin="normal"
              InputLabelProps={{ shrink: true }}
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
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            margin="normal"
            InputLabelProps={{ shrink: true }}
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

          <FormControl fullWidth margin="normal">
            <InputLabel>Diagnosis Codes (Optional)</InputLabel>
            <Select
              multiple
              value={selectedDiagnosisCodes}
              onChange={handleDiagnosisCodeChange}
              input={<OutlinedInput label="Diagnosis Codes (Optional)" />}
              renderValue={(selected) => (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {selected.map((value) => {
                    const diagnosis = diagnoses.find((d) => d.code === value);
                    return (
                      <Chip
                        key={value}
                        label={`${value}${
                          diagnosis ? ` - ${diagnosis.name}` : ""
                        }`}
                        size="small"
                      />
                    );
                  })}
                </Box>
              )}
            >
              {diagnoses.map((diagnosis) => (
                <MenuItem key={diagnosis.code} value={diagnosis.code}>
                  {diagnosis.code} - {diagnosis.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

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
