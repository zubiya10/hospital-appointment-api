import prisma from "./lib/prisma";

async function main() {
  await prisma.appointments.deleteMany();
await prisma.patients.deleteMany();
await prisma.doctors.deleteMany();

  const drPriya = await prisma.doctors.create({
    data: {
      name: "Dr. Priya Sharma",
      specialty: "Cardiology",
      email: "priya.sharma@hospital.io",
    },
  });

  const drVikram = await prisma.doctors.create({
    data: {
      name: "Dr. Vikram Rao",
      specialty: "Neurology",
      email: "vikram.rao@hospital.io",
    },
  });

  const aditi = await prisma.patients.create({
    data: {
      name: "Aditi Mehra",
      email: "aditi@example.com",
      phone: "9876543210",
      date_of_birth: new Date("1990-04-12"),
    },
  });

  const rahul = await prisma.patients.create({
    data: {
      name: "Rahul Singh",
      email: "rahul@example.com",
    },
  });

  await prisma.appointments.create({
    data: {
      appointment_date: new Date(Date.now() + 24 * 60 * 60 * 1000),
      status: "scheduled",
      notes: "Regular checkup",
      patients: { connect: { id: aditi.id } },
      doctors: { connect: { id: drPriya.id } },
    },
  });

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });