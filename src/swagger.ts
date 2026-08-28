
import swaggerUi from "swagger-ui-express";

export const swaggerSpec = {
  openapi: "3.0.0",

  info: {
    title: "Hospital Appointment API",
    version: "1.0.0",
    description:
      "REST API for managing hospital patients, doctors, and appointments.",
  },

  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development server",
    },
  ],

  tags: [
    {
      name: "Health",
      description: "API health check",
    },
    {
      name: "Patients",
      description: "Patient management",
    },
    {
      name: "Doctors",
      description: "Doctor management",
    },
    {
      name: "Appointments",
      description: "Appointment management",
    },
  ],

  paths: {
    "/": {
      get: {
        tags: ["Health"],
        summary: "API home",
        responses: {
          "200": {
            description: "API is running",
          },
        },
      },
    },

    "/health": {
      get: {
        tags: ["Health"],
        summary: "Check API and database health",
        responses: {
          "200": {
            description: "Database is connected",
          },
          "500": {
            description: "Database is disconnected",
          },
        },
      },
    },

    "/patients": {
      get: {
        tags: ["Patients"],
        summary: "Search patients",
        parameters: [
          {
            name: "name",
            in: "query",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "List of patients",
          },
        },
      },

      post: {
        tags: ["Patients"],
        summary: "Create a patient",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreatePatient",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Patient created",
          },
          "400": {
            description: "Invalid patient data",
          },
          "409": {
            description: "Email already exists",
          },
        },
      },
    },

    "/patients/{id}": {
      get: {
        tags: ["Patients"],
        summary: "Get patient by ID",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Patient found",
          },
          "400": {
            description: "Invalid patient ID",
          },
          "404": {
            description: "Patient not found",
          },
        },
      },

      delete: {
        tags: ["Patients"],
        summary: "Delete patient",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Patient deleted",
          },
          "404": {
            description: "Patient not found",
          },
        },
      },
    },

    "/patients/{id}/phone": {
      patch: {
        tags: ["Patients"],
        summary: "Update patient phone",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["phone"],
                properties: {
                  phone: {
                    type: "string",
                    example: "9876543210",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Phone updated",
          },
          "400": {
            description: "Invalid phone",
          },
        },
      },
    },

    "/doctors": {
      get: {
        tags: ["Doctors"],
        summary: "List doctors",
        parameters: [
          {
            name: "specialty",
            in: "query",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "List of doctors",
          },
        },
      },

      post: {
        tags: ["Doctors"],
        summary: "Create a doctor",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateDoctor",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Doctor created",
          },
          "400": {
            description: "Invalid doctor data",
          },
          "409": {
            description: "Email already exists",
          },
        },
      },
    },

    "/doctors/{id}": {
      get: {
        tags: ["Doctors"],
        summary: "Get doctor by ID",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Doctor found",
          },
          "404": {
            description: "Doctor not found",
          },
        },
      },

      delete: {
        tags: ["Doctors"],
        summary: "Delete doctor",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Doctor deleted",
          },
          "404": {
            description: "Doctor not found",
          },
        },
      },
    },

    "/doctors/{id}/appointments": {
      get: {
        tags: ["Appointments"],
        summary: "Get doctor's upcoming appointments",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Upcoming appointments",
          },
          "404": {
            description: "Doctor not found",
          },
        },
      },
    },

    "/appointments": {
      post: {
        tags: ["Appointments"],
        summary: "Book an appointment",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateAppointment",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Appointment created",
          },
          "400": {
            description: "Invalid appointment data",
          },
          "404": {
            description: "Patient or doctor not found",
          },
          "409": {
            description: "Doctor already has an appointment",
          },
        },
      },
    },

    "/appointments/{id}": {
      get: {
        tags: ["Appointments"],
        summary: "Get complete appointment details",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Appointment found",
          },
          "404": {
            description: "Appointment not found",
          },
        },
      },

      delete: {
        tags: ["Appointments"],
        summary: "Delete appointment",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Appointment deleted",
          },
          "404": {
            description: "Appointment not found",
          },
        },
      },
    },

    "/appointments/{id}/status": {
      patch: {
        tags: ["Appointments"],
        summary: "Update appointment status",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/AppointmentStatus",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Status updated",
          },
          "400": {
            description: "Invalid status",
          },
          "404": {
            description: "Appointment not found",
          },
        },
      },
    },

    "/patients/{id}/appointments/cancel": {
      patch: {
        tags: ["Appointments"],
        summary: "Cancel all scheduled appointments for a patient",
        parameters: [
          {
            $ref: "#/components/parameters/Id",
          },
        ],
        responses: {
          "200": {
            description: "Appointments cancelled",
          },
          "404": {
            description: "Patient not found",
          },
        },
      },
    },
  },

  components: {
    parameters: {
      Id: {
        name: "id",
        in: "path",
        required: true,
        schema: {
          type: "integer",
          example: 1,
        },
      },
    },

    schemas: {
      CreatePatient: {
        type: "object",
        required: ["name", "email"],
        properties: {
          name: {
            type: "string",
            example: "Aditi Mehra",
          },
          email: {
            type: "string",
            format: "email",
            example: "aditi@example.com",
          },
          phone: {
            type: "string",
            example: "9876543210",
          },
          dateOfBirth: {
            type: "string",
            format: "date",
            example: "1990-04-12",
          },
        },
      },

      CreateDoctor: {
        type: "object",
        required: ["name", "specialty", "email"],
        properties: {
          name: {
            type: "string",
            example: "Dr. Ananya",
          },
          specialty: {
            type: "string",
            example: "Cardiology",
          },
          email: {
            type: "string",
            format: "email",
            example: "ananya@hospital.io",
          },
        },
      },

      CreateAppointment: {
        type: "object",
        required: ["patientId", "doctorId", "date"],
        properties: {
          patientId: {
            type: "integer",
            example: 6,
          },
          doctorId: {
            type: "integer",
            example: 8,
          },
          date: {
            type: "string",
            format: "date-time",
            example: "2026-10-10T10:00:00",
          },
          notes: {
            type: "string",
            example: "Regular consultation",
          },
        },
      },

      AppointmentStatus: {
        type: "object",
        required: ["status"],
        properties: {
          status: {
            type: "string",
            enum: [
              "scheduled",
              "completed",
              "cancelled",
            ],
            example: "completed",
          },
        },
      },
    },
  },
};

export { swaggerUi };

