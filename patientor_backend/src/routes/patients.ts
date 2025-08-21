import express from "express";
import patientsService from "../services/patientsService";
import toNewPerson from "../utils";

const router = express.Router();

router.get("/", (_req, res) => {
  res.json(patientsService.getAllPatients());
});

router.post("/", (req, res) => {
  try {
    const newPatient = toNewPerson(req.body);
    const addPatient = patientsService.addPatient(newPatient);
    res.json(addPatient);
  } catch (error) {
    let errorMessage = "Something went wrong.";
    if (error instanceof Error) {
      errorMessage += " Error: " + error.message;
    }
    res.status(400).send(errorMessage);
  }
});

export default router;
