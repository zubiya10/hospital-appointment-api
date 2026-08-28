import prisma from "./lib/prisma";

export async function createPatient(data: {
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
}) {
  return prisma.patients.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      date_of_birth: data.dateOfBirth ?? null,
    },
  });
}

export async function getPatient(id: number) {
  const patient = await prisma.patients.findUnique({
    where: { id },
  });

  if (patient === null) {
    throw new Error("Patient not found");
  }

  return patient;
}

export async function searchPatients(nameFragment: string) {
  return prisma.patients.findMany({
    where: {
      name: {
        contains: nameFragment,
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}

export async function updatePatientPhone(
  id: number,
  phone: string
) {
  return prisma.patients.update({
    where: { id },
    data: { phone },
  });
}

export async function deletePatient(id: number) {
  return prisma.patients.delete({
    where: { id },
  });
}