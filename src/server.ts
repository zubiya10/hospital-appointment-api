
import express from "express";
import cors from "cors";
import prisma from "./lib/prisma";

import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments";

const app = express();

app.use(cors());
app.use(express.json());

// ==================== HOME ====================

app.get("/", (req, res) => {
  res.json({
    message: "Hospital Appointment API is running",
  });
});

// ==================== HEALTH ====================

app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.error("Health check error:", error);

    res.status(500).json({
      status: "error",
      database: "disconnected",
    });
  }
});

// ==================== PATIENTS ====================

// Create patient
app.post("/patients", async (req, res) => {
  try {
    const { name, email, phone, dateOfBirth } = req.body;

    // Required fields
    if (!name || !email) {
      return res.status(400).json({
        error: "Name and email are required",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: "Invalid email format",
      });
    }

    // Phone validation
    if (phone !== undefined && phone !== null) {
      if (typeof phone !== "string" || !/^\d{10}$/.test(phone)) {
        return res.status(400).json({
          error: "Phone must be exactly 10 digits",
        });
      }
    }

    // Date of birth validation
    let parsedDateOfBirth: Date | undefined;

    if (dateOfBirth !== undefined && dateOfBirth !== null) {
      parsedDateOfBirth = new Date(dateOfBirth);

      if (Number.isNaN(parsedDateOfBirth.getTime())) {
        return res.status(400).json({
          error: "Invalid date of birth",
        });
      }
    }

    const patient = await createPatient({
      name,
      email,
      phone,
      dateOfBirth: parsedDateOfBirth,
    });

    res.status(201).json(patient);
  } catch (error: any) {
    console.error("Create patient error:", error);

    // Prisma unique constraint
    if (error?.code === "P2002") {
      return res.status(409).json({
        error: "Email already exists",
      });
    }

    res.status(500).json({
      error: "Failed to create patient",
    });
  }
});

// Get patient
app.get("/patients/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid patient ID",
      });
    }

    const patient = await getPatient(id);

    res.json(patient);
  } catch (error: any) {
    console.error("Get patient error:", error);

    res.status(404).json({
      error: "Patient not found",
    });
  }
});

// Search patients
app.get("/patients", async (req, res) => {
  try {
    const name = String(req.query.name ?? "");

    const patients = await searchPatients(name);

    res.json(patients);
  } catch (error) {
    console.error("Search patients error:", error);

    res.status(500).json({
      error: "Failed to search patients",
    });
  }
});

// Update patient phone
app.patch("/patients/:id/phone", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { phone } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid patient ID",
      });
    }

    if (!phone) {
      return res.status(400).json({
        error: "Phone is required",
      });
    }

    if (typeof phone !== "string" || !/^\d{10}$/.test(phone)) {
      return res.status(400).json({
        error: "Phone must be exactly 10 digits",
      });
    }

    const patient = await updatePatientPhone(id, phone);

    res.json(patient);
  } catch (error: any) {
    console.error("Update patient phone error:", error);

    if (error?.code === "P2025") {
      return res.status(404).json({
        error: "Patient not found",
      });
    }

    res.status(500).json({
      error: "Failed to update phone",
    });
  }
});

// Delete patient
app.delete("/patients/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid patient ID",
      });
    }

    const patient = await deletePatient(id);

    res.json(patient);
  } catch (error: any) {
    console.error("Delete patient error:", error);

    if (error?.code === "P2025") {
      return res.status(404).json({
        error: "Patient not found",
      });
    }

    res.status(500).json({
      error: "Failed to delete patient",
    });
  }
});

// ==================== DOCTORS ====================

// Create doctor
app.post("/doctors", async (req, res) => {
  try {
    const { name, specialty, email } = req.body;

    if (!name || !specialty || !email) {
      return res.status(400).json({
        error: "Name, specialty and email are required",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: "Invalid email format",
      });
    }

    const doctor = await createDoctor({
      name,
      specialty,
      email,
    });

    res.status(201).json(doctor);
  } catch (error: any) {
    console.error("Create doctor error:", error);

    // Prisma unique constraint
    if (error?.code === "P2002") {
      return res.status(409).json({
        error: "Email already exists",
      });
    }

    res.status(500).json({
      error: "Failed to create doctor",
    });
  }
});

// Get doctor
app.get("/doctors/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid doctor ID",
      });
    }

    const doctor = await getDoctor(id);

    res.json(doctor);
  } catch (error: any) {
    console.error("Get doctor error:", error);

    res.status(404).json({
      error: "Doctor not found",
    });
  }
});

// List doctors by specialty
app.get("/doctors", async (req, res) => {
  try {
    const specialty = String(req.query.specialty ?? "");

    const doctors = await listDoctorsBySpecialty(specialty);

    res.json(doctors);
  } catch (error) {
    console.error("List doctors error:", error);

    res.status(500).json({
      error: "Failed to list doctors",
    });
  }
});

// Delete doctor
app.delete("/doctors/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid doctor ID",
      });
    }

    const doctor = await deleteDoctor(id);

    res.json(doctor);
  } catch (error: any) {
    console.error("Delete doctor error:", error);

    if (error?.code === "P2025") {
      return res.status(404).json({
        error: "Doctor not found",
      });
    }

    res.status(500).json({
      error: "Failed to delete doctor",
    });
  }
});

// ==================== APPOINTMENTS ====================

// Book appointment
app.post("/appointments", async (req, res) => {
  try {
    const {
      patientId,
      doctorId,
      date,
      notes,
    } = req.body;

    // Required fields
    if (
      patientId === undefined ||
      doctorId === undefined ||
      !date
    ) {
      return res.status(400).json({
        error: "patientId, doctorId and date are required",
      });
    }

    const patientIdNumber = Number(patientId);
    const doctorIdNumber = Number(doctorId);

    // Validate patient ID
    if (
      !Number.isInteger(patientIdNumber) ||
      patientIdNumber <= 0
    ) {
      return res.status(400).json({
        error: "Invalid patient ID",
      });
    }

    // Validate doctor ID
    if (
      !Number.isInteger(doctorIdNumber) ||
      doctorIdNumber <= 0
    ) {
      return res.status(400).json({
        error: "Invalid doctor ID",
      });
    }

    // Validate date
    const appointmentDate = new Date(date);

    if (Number.isNaN(appointmentDate.getTime())) {
      return res.status(400).json({
        error: "Invalid appointment date",
      });
    }

    // Validate notes
    if (
      notes !== undefined &&
      notes !== null &&
      typeof notes !== "string"
    ) {
      return res.status(400).json({
        error: "Notes must be a string",
      });
    }

    const appointment = await bookAppointment(
      patientIdNumber,
      doctorIdNumber,
      appointmentDate,
      notes
    );

    res.status(201).json(appointment);
  } catch (error: any) {
    console.error("Book appointment error:", error);

    // Custom validation errors
    if (error instanceof Error) {
      if (error.message === "Patient not found") {
        return res.status(404).json({
          error: "Patient not found",
        });
      }

      if (error.message === "Doctor not found") {
        return res.status(404).json({
          error: "Doctor not found",
        });
      }

      if (
        error.message ===
        "Appointment date must be in the future"
      ) {
        return res.status(400).json({
          error: "Appointment date must be in the future",
        });
      }

      if (
        error.message ===
        "Doctor already has an appointment at this time"
      ) {
        return res.status(409).json({
          error:
            "Doctor already has an appointment at this time",
        });
      }
    }

    // Prisma foreign key error
    if (error?.code === "P2003") {
      return res.status(400).json({
        error: "Invalid patient or doctor",
      });
    }

    res.status(500).json({
      error: "Failed to book appointment",
    });
  }
});

// Get full appointment
app.get("/appointments/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid appointment ID",
      });
    }

    const appointment = await getAppointmentFull(id);

    res.json(appointment);
  } catch (error: any) {
    console.error("Get appointment error:", error);

    res.status(404).json({
      error: "Appointment not found",
    });
  }
});

// Get doctor's upcoming appointments
app.get(
  "/doctors/:id/appointments",
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid doctor ID",
        });
      }

      const appointments =
        await getDoctorUpcomingAppointments(id);

      res.json(appointments);
    } catch (error: any) {
      console.error(
        "Get doctor appointments error:",
        error
      );

      if (
        error instanceof Error &&
        error.message === "Doctor not found"
      ) {
        return res.status(404).json({
          error: "Doctor not found",
        });
      }

      res.status(500).json({
        error: "Failed to fetch doctor appointments",
      });
    }
  }
);

// Update appointment status
app.patch(
  "/appointments/:id/status",
  async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid appointment ID",
        });
      }

      const validStatuses = [
        "scheduled",
        "completed",
        "cancelled",
      ];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          error:
            "Status must be scheduled, completed, or cancelled",
        });
      }

      const appointment =
        await setAppointmentStatus(id, status);

      res.json(appointment);
    } catch (error: any) {
      console.error(
        "Update appointment status error:",
        error
      );

      if (
        error instanceof Error &&
        error.message === "Appointment not found"
      ) {
        return res.status(404).json({
          error: "Appointment not found",
        });
      }

      if (error?.code === "P2025") {
        return res.status(404).json({
          error: "Appointment not found",
        });
      }

      res.status(500).json({
        error: "Failed to update appointment status",
      });
    }
  }
);

// Cancel all patient's scheduled appointments
app.patch(
  "/patients/:id/appointments/cancel",
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid patient ID",
        });
      }

      const count =
        await cancelAllPatientAppointments(id);

      res.json({
        message: "Appointments cancelled",
        count,
      });
    } catch (error: any) {
      console.error(
        "Cancel patient appointments error:",
        error
      );

      if (
        error instanceof Error &&
        error.message === "Patient not found"
      ) {
        return res.status(404).json({
          error: "Patient not found",
        });
      }

      res.status(500).json({
        error: "Failed to cancel appointments",
      });
    }
  }
);

// Delete appointment
app.delete(
  "/appointments/:id",
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid appointment ID",
        });
      }

      const appointment =
        await deleteAppointment(id);

      res.json(appointment);
    } catch (error: any) {
      console.error(
        "Delete appointment error:",
        error
      );

      if (error?.code === "P2025") {
        return res.status(404).json({
          error: "Appointment not found",
        });
      }

      res.status(500).json({
        error: "Failed to delete appointment",
      });
    }
  }
);

// ==================== 404 HANDLER ====================

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

// ==================== GLOBAL ERROR HANDLER ====================

app.use(
  (
    error: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Unhandled error:", error);

    res.status(500).json({
      error: "Internal server error",
    });
  }
);

// ==================== SERVER ====================

const PORT =  Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(
    `Server running at http://localhost:${PORT}`
  );
});

