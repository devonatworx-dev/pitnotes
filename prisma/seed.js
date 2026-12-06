const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const sessions = [
  {
    track: "Laguna Seca",
    date: new Date("2026-10-04"),
    bikeName: "2023 Yamaha R7",
    weather: "Sunny, light wind",
    tempC: 24,
    tirePressureFrontPsi: 30.5,
    tirePressureRearPsi: 28.0,
    suspensionNotes: "Added 2 clicks rebound front after T2 pumping. Rear sag 30mm.",
    bestLapTime: "1:42.3",
    fuelMix: "93 octane pump gas",
    generalNotes:
      "Corkscrew entry still scary at speed, braked a touch earlier in PM session and lap times improved. Need stickier rear for next time.",
  },
  {
    track: "Laguna Seca",
    date: new Date("2026-08-16"),
    bikeName: "2023 Yamaha R7",
    weather: "Overcast, cool track temp",
    tempC: 19,
    tirePressureFrontPsi: 29.0,
    tirePressureRearPsi: 27.0,
    suspensionNotes: "Softened compression 1 click front, felt more planted through Rainbow.",
    bestLapTime: "1:44.1",
    fuelMix: "93 octane pump gas",
    generalNotes: "First session back after off-season. Knee down consistently by lunch.",
  },
  {
    track: "Thunderhill West",
    date: new Date("2026-09-21"),
    bikeName: "2021 Kawasaki ZX-6R",
    weather: "Hot, 90s all day",
    tempC: 34,
    tirePressureFrontPsi: 32.0,
    tirePressureRearPsi: 30.0,
    suspensionNotes: "Dropped rear ride height 3mm for more front grip on corner entry.",
    bestLapTime: "1:58.7",
    fuelMix: "VP MRX02",
    generalNotes:
      "Front tire went off in the last session from heat, pulled in two laps early. Bring a spare front next time.",
  },
  {
    track: "Thunderhill West",
    date: new Date("2026-07-12"),
    bikeName: "2021 Kawasaki ZX-6R",
    weather: "Clear, morning fog burned off by 9am",
    tempC: 22,
    tirePressureFrontPsi: 31.0,
    tirePressureRearPsi: 29.0,
    suspensionNotes: null,
    bestLapTime: "2:01.4",
    fuelMix: "91 octane pump gas",
    generalNotes: "Coaching day with instructor. Worked mostly on turn 9 and 10 lines.",
  },
  {
    track: "Buttonwillow CW13",
    date: new Date("2026-11-02"),
    bikeName: "2023 Yamaha R7",
    weather: "Windy, gusty on back straight",
    tempC: 17,
    tirePressureFrontPsi: 29.5,
    tirePressureRearPsi: 27.5,
    suspensionNotes: "Stock settings, first time on this bike at this track.",
    bestLapTime: "2:11.9",
    fuelMix: "93 octane pump gas",
    generalNotes:
      "New track for me. Esses are tighter than they look on video. Need more track time before pushing.",
  },
];

async function main() {
  console.log("Seeding database...");
  for (const s of sessions) {
    await prisma.session.create({ data: s });
  }
  console.log(`Seeded ${sessions.length} sessions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
