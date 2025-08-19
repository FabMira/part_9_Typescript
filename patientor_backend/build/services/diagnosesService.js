"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const diagnoses_data_json_1 = __importDefault(require("../data/diagnoses_data.json"));
const diagnoses = diagnoses_data_json_1.default;
const getAllDiagnoses = () => {
    return diagnoses;
};
exports.default = {
    getAllDiagnoses,
};
