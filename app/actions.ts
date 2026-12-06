"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

function str(fd: FormData, key: string): string {
  return (fd.get(key) as string | null)?.trim() ?? "";
}

function optStr(fd: FormData, key: string): string | null {
  const v = str(fd, key);
  return v.length > 0 ? v : null;
}

function optInt(fd: FormData, key: string): number | null {
  const v = str(fd, key);
  if (v.length === 0) return null;
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? null : n;
}

function toFloat(fd: FormData, key: string): number {
  const v = str(fd, key);
  const n = parseFloat(v);
  return Number.isNaN(n) ? 0 : n;
}

export async function createSession(formData: FormData) {
  const data = {
    track: str(formData, "track"),
    date: new Date(str(formData, "date")),
    bikeName: str(formData, "bikeName"),
    weather: str(formData, "weather"),
    tempC: optInt(formData, "tempC"),
    tirePressureFrontPsi: toFloat(formData, "tirePressureFrontPsi"),
    tirePressureRearPsi: toFloat(formData, "tirePressureRearPsi"),
    suspensionNotes: optStr(formData, "suspensionNotes"),
    bestLapTime: optStr(formData, "bestLapTime"),
    fuelMix: optStr(formData, "fuelMix"),
    generalNotes: optStr(formData, "generalNotes"),
  };

  const created = await prisma.session.create({ data });
  revalidatePath("/");
  redirect(`/sessions/${created.id}`);
}

export async function updateSession(id: number, formData: FormData) {
  const data = {
    track: str(formData, "track"),
    date: new Date(str(formData, "date")),
    bikeName: str(formData, "bikeName"),
    weather: str(formData, "weather"),
    tempC: optInt(formData, "tempC"),
    tirePressureFrontPsi: toFloat(formData, "tirePressureFrontPsi"),
    tirePressureRearPsi: toFloat(formData, "tirePressureRearPsi"),
    suspensionNotes: optStr(formData, "suspensionNotes"),
    bestLapTime: optStr(formData, "bestLapTime"),
    fuelMix: optStr(formData, "fuelMix"),
    generalNotes: optStr(formData, "generalNotes"),
  };

  await prisma.session.update({ where: { id }, data });
  revalidatePath("/");
  revalidatePath(`/sessions/${id}`);
  redirect(`/sessions/${id}`);
}

export async function deleteSession(id: number) {
  await prisma.session.delete({ where: { id } });
  revalidatePath("/");
  redirect("/");
}
