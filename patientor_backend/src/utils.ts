import {
  NewPatient,
  Gender,
  Entry,
  Diagnosis,
  HealthCheckRating,
} from "./types";

const toNewPatient = (object: unknown): NewPatient => {
  if (!object || typeof object !== "object") {
    throw new Error("Incorrect or missing data");
  }

  if (
    "name" in object &&
    "dateOfBirth" in object &&
    "ssn" in object &&
    "gender" in object &&
    "occupation" in object
  ) {
    const newPatient: NewPatient = {
      name: parseName(object.name),
      dateOfBirth: parseDateOfBirth(object.dateOfBirth),
      ssn: parseSsn(object.ssn),
      gender: parseGender(object.gender),
      occupation: parseOccupation(object.occupation),
      entries: [],
    };
    return newPatient;
  }
  throw new Error("Incorrect data: some fields are missing");
};

const parseName = (name: unknown): string => {
  if (!name || !isString(name)) {
    throw new Error("Incorrect or missing name");
  }

  return name;
};

const parseDateOfBirth = (dateOfBirth: unknown): string => {
  if (!dateOfBirth || !isString(dateOfBirth)) {
    throw new Error("Incorrect or missing dateOfBirth");
  }

  return dateOfBirth;
};

const parseSsn = (ssn: unknown): string => {
  if (!ssn || !isString(ssn)) {
    throw new Error("Incorrect or missing ssn");
  }

  return ssn;
};

const parseGender = (gender: unknown): Gender => {
  if (!gender || !isString(gender) || !isGender(gender)) {
    throw new Error("Incorrect or missing gender");
  }

  return gender;
};

const parseOccupation = (occupation: unknown): string => {
  if (!occupation || !isString(occupation)) {
    throw new Error("Incorrect or missing occupation");
  }

  return occupation;
};

const isString = (text: unknown): text is string => {
  return typeof text === "string" || text instanceof String;
};

const isGender = (param: string): param is Gender => {
  return Object.values(Gender)
    .map((v) => v.toString())
    .includes(param);
};

const toNewEntry = (object: unknown): Omit<Entry, "id"> => {
  if (!object || typeof object !== "object") {
    throw new Error("Incorrect or missing data");
  }

  if (
    "type" in object &&
    "date" in object &&
    "description" in object &&
    "specialist" in object
  ) {
    const baseEntry = {
      date: parseDate(object.date),
      description: parseDescription(object.description),
      specialist: parseSpecialist(object.specialist),
      ...(parseDiagnosisCodes(object).length > 0 && {
        diagnosisCodes: parseDiagnosisCodes(object),
      }),
    };

    switch (object.type) {
      case "Hospital":
        if ("discharge" in object) {
          return {
            ...baseEntry,
            type: "Hospital" as const,
            discharge: parseDischarge(object.discharge),
          } as Omit<Entry, "id">;
        }
        throw new Error("Missing discharge information for Hospital entry");

      case "HealthCheck":
        if ("healthCheckRating" in object) {
          return {
            ...baseEntry,
            type: "HealthCheck" as const,
            healthCheckRating: parseHealthCheckRating(object.healthCheckRating),
          } as Omit<Entry, "id">;
        }
        throw new Error("Missing healthCheckRating for HealthCheck entry");

      case "OccupationalHealthcare":
        if ("employerName" in object) {
          return {
            ...baseEntry,
            type: "OccupationalHealthcare" as const,
            employerName: parseEmployerName(object.employerName),
            sickLeave:
              "sickLeave" in object
                ? parseSickLeave(object.sickLeave)
                : undefined,
          } as Omit<Entry, "id">;
        }
        throw new Error(
          "Missing employerName for OccupationalHealthcare entry"
        );

      default:
        throw new Error("Invalid entry type");
    }
  }
  throw new Error("Incorrect data: some fields are missing");
};

function parseDate(date: unknown): string {
  if (!date || !isString(date) || date.trim() === "") {
    throw new Error("Incorrect or missing date");
  }

  return date.trim();
}

function parseDescription(description: unknown): string {
  if (!description || !isString(description) || description.trim() === "") {
    throw new Error("Incorrect or missing description");
  }

  return description.trim();
}

function parseSpecialist(specialist: unknown): string {
  if (!specialist || !isString(specialist) || specialist.trim() === "") {
    throw new Error("Incorrect or missing specialist");
  }

  return specialist.trim();
}

function parseDiagnosisCodes(object: unknown): Array<Diagnosis["code"]> {
  if (!object || typeof object !== "object" || !("diagnosisCodes" in object)) {
    // return empty array if diagnosisCodes is not provided
    return [] as Array<Diagnosis["code"]>;
  }

  // Check if diagnosisCodes is provided but empty or null
  if (
    !object.diagnosisCodes ||
    (Array.isArray(object.diagnosisCodes) && object.diagnosisCodes.length === 0)
  ) {
    return [] as Array<Diagnosis["code"]>;
  }

  return object.diagnosisCodes as Array<Diagnosis["code"]>;
}

function parseDischarge(discharge: unknown): {
  date: string;
  criteria: string;
} {
  if (!discharge || typeof discharge !== "object") {
    throw new Error("Incorrect or missing discharge");
  }

  if ("date" in discharge && "criteria" in discharge) {
    return {
      date: parseDate(discharge.date),
      criteria: parseDescription(discharge.criteria),
    };
  }

  throw new Error("Discharge missing date or criteria");
}

function parseHealthCheckRating(rating: unknown): HealthCheckRating {
  if (typeof rating !== "number") {
    throw new Error("Health check rating must be a number");
  }

  if (rating < 0 || rating > 3) {
    throw new Error("Health check rating must be between 0 and 3");
  }

  if (!Object.values(HealthCheckRating).includes(rating)) {
    throw new Error("Invalid health check rating value");
  }

  return rating;
}

function parseEmployerName(employerName: unknown): string {
  if (!employerName || !isString(employerName) || employerName.trim() === "") {
    throw new Error("Incorrect or missing employer name");
  }

  return employerName.trim();
}

function parseSickLeave(sickLeave: unknown): {
  startDate: string;
  endDate: string;
} {
  if (!sickLeave || typeof sickLeave !== "object") {
    throw new Error("Incorrect or missing sick leave");
  }

  if ("startDate" in sickLeave && "endDate" in sickLeave) {
    return {
      startDate: parseDate(sickLeave.startDate),
      endDate: parseDate(sickLeave.endDate),
    };
  }

  throw new Error("Sick leave missing startDate or endDate");
}

export { toNewPatient, toNewEntry };
