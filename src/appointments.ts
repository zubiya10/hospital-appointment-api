
import prisma from "./lib/prisma";

export async function bookAppointment(
  patientId: number,
  doctorId: number,
  date: Date,
  notes?: string
) {
  // Validate patient exists
  const patient = await prisma.patients.findUnique({
    where: { id: patientId },
  });

  if (!patient) {
    throw new Error("Patient not found");
  }

  // Validate doctor exists
  const doctor = await prisma.doctors.findUnique({
    where: { id: doctorId },
  });

  if (!doctor) {
    throw new Error("Doctor not found");
  }

  // Prevent appointments in the past
  if (date <= new Date()) {
    throw new Error("Appointment date must be in the future");
  }

  // Prevent double booking
  const existingAppointment =
    await prisma.appointments.findFirst({
      where: {
        doctor_id: doctorId,
        appointment_date: date,
        status: "scheduled",
      },
    });

  if (existingAppointment) {
    throw new Error(
      "Doctor already has an appointment at this time"
    );
  }

  // Create appointment
  return prisma.appointments.create({
    data: {
      appointment_date: date,
      notes: notes ?? null,

      patients: {
        connect: {
          id: patientId,
        },
      },

      doctors: {
        connect: {
          id: doctorId,
        },
      },
    },

    include: {
      patients: {
        select: {
          name: true,
          email: true,
        },
      },

      doctors: {
        select: {
          name: true,
          specialty: true,
        },
      },
    },
  });
}

export async function getAppointmentFull(id: number) {
  const appointment =
    await prisma.appointments.findUnique({
      where: { id },

      include: {
        patients: true,
        doctors: true,
      },
    });

  if (!appointment) {
    throw new Error("Appointment not found");
  }

  return appointment;
}

export async function getDoctorUpcomingAppointments(
  doctorId: number
) {
  // Make sure doctor exists
  const doctor = await prisma.doctors.findUnique({
    where: { id: doctorId },
  });

  if (!doctor) {
    throw new Error("Doctor not found");
  }

  return prisma.appointments.findMany({
    where: {
      doctor_id: doctorId,
      status: "scheduled",

      appointment_date: {
        gte: new Date(),
      },
    },

    orderBy: {
      appointment_date: "asc",
    },

    include: {
      patients: {
        select: {
          name: true,
          phone: true,
        },
      },
    },
  });
}

export async function setAppointmentStatus(
  id: number,
  status: "scheduled" | "completed" | "cancelled"
) {
  const appointment =
    await prisma.appointments.findUnique({
      where: { id },
    });

  if (!appointment) {
    throw new Error("Appointment not found");
  }

  return prisma.appointments.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(
  patientId: number
) {
  // Make sure patient exists
  const patient = await prisma.patients.findUnique({
    where: { id: patientId },
  });

  if (!patient) {
    throw new Error("Patient not found");
  }

  const result = await prisma.appointments.updateMany({
    where: {
      patient_id: patientId,
      status: "scheduled",
    },

    data: {
      status: "cancelled",
    },
  });

  return result.count;
}

export async function deleteAppointment(id: number) {
  const appointment =
    await prisma.appointments.findUnique({
      where: { id },
    });

  if (!appointment) {
    throw new Error("Appointment not found");
  }

  return prisma.appointments.delete({
    where: { id },
  });
}

