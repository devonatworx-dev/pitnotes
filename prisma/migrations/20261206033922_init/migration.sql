-- CreateTable
CREATE TABLE "Session" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "track" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "bikeName" TEXT NOT NULL,
    "weather" TEXT NOT NULL,
    "tempC" INTEGER,
    "tirePressureFrontPsi" REAL NOT NULL,
    "tirePressureRearPsi" REAL NOT NULL,
    "suspensionNotes" TEXT,
    "bestLapTime" TEXT,
    "fuelMix" TEXT,
    "generalNotes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
