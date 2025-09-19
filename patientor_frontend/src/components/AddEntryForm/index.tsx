import React, { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { HealthCheckRating } from "../../types";

interface AddEntryFormProps {
  onSubmit: (entry: {
    type: "HealthCheck";
    date: string;
    description: string;
    specialist: string;
    healthCheckRating: HealthCheckRating;
    diagnosisCodes?: string[];
  }) => void;
  onCancel: () => void;
}

const AddEntryForm = ({ onSubmit, onCancel }: AddEntryFormProps) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthCheckRating] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const entry = {
      type: "HealthCheck" as const,
      date,
      description,
      specialist,
      healthCheckRating: Number(healthCheckRating) as HealthCheckRating,
      diagnosisCodes: diagnosisCodes
        .split(",")
        .map((code) => code.trim())
        .filter((code) => code.length > 0),
    };

    onSubmit(entry);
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
          New HealthCheck Entry
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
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

          <TextField
            fullWidth
            label="Health Check Rating (0-3)"
            value={healthCheckRating}
            onChange={(e) => setHealthCheckRating(e.target.value)}
            margin="normal"
            placeholder="0 = Healthy, 1 = Low Risk, 2 = High Risk, 3 = Critical Risk"
          />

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
