import { useEffect, useState } from "react";
import { Male, Female } from "@mui/icons-material";
import { Button, Box } from "@mui/material";
import axios from "axios";

import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import { Diagnosis, Patient, HealthCheckRating, Entry } from "../../types";
import HospitalEntry from "../Entries/HospitalEntry";
import HealthcheckEntry from "../Entries/HealthcheckEntry";
import OccupationalHealthCareEntry from "../Entries/OccupationalHealthCareEntry";
import AddEntryForm from "../AddEntryForm";
import Notification from "../Notification";
import "./PatientInfoPage.css";

interface Props {
  patientId: string;
}

const PatientInfoPage = ({ patientId }: Props) => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type: "error" | "success" | "warning" | "info";
  } | null>(null);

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
      setDiagnoses(diagnoses);
    };
    void fetchDiagnoses();
  }, []);

  const handleAddEntry = async (
    entry: {
      type: "HealthCheck" | "Hospital" | "OccupationalHealthcare";
      date: string;
      description: string;
      specialist: string;
      diagnosisCodes?: string[];
    } & (
      | { type: "HealthCheck"; healthCheckRating: HealthCheckRating }
      | { type: "Hospital"; discharge: { date: string; criteria: string } }
      | {
          type: "OccupationalHealthcare";
          employerName: string;
          sickLeave?: { startDate: string; endDate: string };
        }
    )
  ) => {
    try {
      await patientService.addEntry(patientId, entry);

      // Fetch the updated patient data from backend
      const updatedPatient = await patientService.getPatient(patientId);
      setPatient(updatedPatient);

      setNotification({
        message: "Entry added successfully!",
        type: "success",
      });

      setShowAddForm(false);
    } catch (error) {
      console.error("Error adding entry:", error);

      let errorMessage = "An error occurred while adding the entry.";

      // Check if it's an axios error with response data
      if (axios.isAxiosError(error) && error.response?.data) {
        // Use the specific error message from the backend response
        const responseData = error.response.data;
        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            (responseData as { error?: string; message?: string }).error ||
            (responseData as { error?: string; message?: string }).message ||
            errorMessage;
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === "string") {
        errorMessage = error;
      }

      // Remove "Something went wrong. Error: " prefix if it exists
      if (errorMessage.startsWith("Something went wrong. Error: ")) {
        errorMessage = errorMessage.substring(29);
      }

      setNotification({
        message: errorMessage,
        type: "error",
      });
    }
  };

  const handleCloseNotification = () => {
    setNotification(null);
  };

  const assertNever = (value: never): never => {
    throw new Error(
      `Unhandled discriminated union member: ${JSON.stringify(value)}`
    );
  };

  return (
    <div>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          open={true}
          onClose={handleCloseNotification}
        />
      )}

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

          <Box sx={{ mt: 3, mb: 2 }}>
            <h3>entries</h3>
            {!showAddForm && (
              <Button
                variant="contained"
                color="primary"
                onClick={() => setShowAddForm(true)}
                sx={{ mb: 2 }}
              >
                Add New Entry
              </Button>
            )}
          </Box>

          {showAddForm && (
            <AddEntryForm
              onSubmit={handleAddEntry}
              onCancel={() => setShowAddForm(false)}
              diagnoses={diagnoses}
            />
          )}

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
