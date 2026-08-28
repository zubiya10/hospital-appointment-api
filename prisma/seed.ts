
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Remove existing data
  // Appointments first because they depend on patients/doctors
  await prisma.appointments.deleteMany();
  await prisma.patients.deleteMany();
  await prisma.doctors.deleteMany();

  console.log("Old data cleared.");

  // =========================
  // CREATE DOCTORS
  // =========================

  const doctor1 = await prisma.doctors.create({
    data: {
      name: "Dr. Priya Sharma",
      specialty: "Cardiology",
      email: "priya.sharma@hospital.io",
    },
  });

  const doctor2 = await prisma.doctors.create({
    data: {
      name: "Dr. Ananya",
      specialty: "Dermatology",
      email: "ananya@hospital.io",
    },
  });

  const doctor3 = await prisma.doctors.create({
    data: {
      name: "Dr. Rahul Mehta",
      specialty: "Neurology",
      email: "rahul.mehta@hospital.io",
    },
  });

  console.log("Doctors created.");

  // =========================
  // CREATE PATIENTS
  // =========================

  const patient1 = await prisma.patients.create({
    data: {
      name: "Aditi Mehra",
      email: "aditi@example.com",
      phone: "9876543210",
      date_of_birth: new Date("1990-04-12"),
    },
  });

  const patient2 = await prisma.patients.create({
    data: {
      name: "Rahul Singh",
      email: "rahul@example.com",
      phone: "9123456789",
      date_of_birth: new Date("1988-09-20"),
    },
  });

  const patient3 = await prisma.patients.create({
    data: {
      name: "Sneha Kumar",
      email: "sneha@example.com",
      phone: "9988776655",
      date_of_birth: new Date("1995-02-15"),
    },
  });

  console.log("Patients created.");

  // =========================
  // CREATE APPOINTMENTS
  // =========================

  await prisma.appointments.create({
    data: {
      patient_id: patient1.id,
      doctor_id: doctor1.id,
      appointment_date: new Date("2026-09-10T10:00:00"),
      status: "scheduled",
      notes: "Regular heart checkup",
    },
  });

  await prisma.appointments.create({
    data: {
      patient_id: patient2.id,
      doctor_id: doctor2.id,
      appointment_date: new Date("2026-09-11T11:00:00"),
      status: "scheduled",
      notes: "Skin consultation",
    },
  });

  await prisma.appointments.create({
    data: {
      patient_id: patient3.id,
      doctor_id: doctor3.id,
      appointment_date: new Date("2026-09-12T14:00:00"),
      status: "scheduled",
      notes: "Neurology consultation",
    },
  });

  console.log("Appointments created.");
  console.log("Database seed completed successfully!");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

