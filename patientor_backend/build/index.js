"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const diagnoses_1 = __importDefault(require("./routes/diagnoses"));
const patients_1 = __importDefault(require("./routes/patients"));
const app = (0, express_1.default)();
// Enable CORS for requests from http://localhost:5173
app.use((0, cors_1.default)({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"], // Adjust based on your API needs
    allowedHeaders: ["Content-Type", "Authorization"], // Adjust as needed
}));
app.use(express_1.default.json());
const PORT = 3001;
app.get("/api/ping", (_req, res) => {
    console.log("Someone pinged here");
    res.send("pong");
});
app.use("/api/diagnoses", diagnoses_1.default);
app.use("/api/patients", patients_1.default);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
