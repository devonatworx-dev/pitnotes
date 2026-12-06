type SessionDefaults = {
  track?: string;
  date?: string; // yyyy-mm-dd
  bikeName?: string;
  weather?: string;
  tempC?: number | null;
  tirePressureFrontPsi?: number;
  tirePressureRearPsi?: number;
  suspensionNotes?: string | null;
  bestLapTime?: string | null;
  fuelMix?: string | null;
  generalNotes?: string | null;
};

export default function SessionForm({
  action,
  defaults,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  defaults?: SessionDefaults;
  submitLabel: string;
}) {
  const d = defaults ?? {};

  return (
    <form action={action} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Track" required>
          <input
            name="track"
            required
            defaultValue={d.track}
            placeholder="Laguna Seca"
            className="input"
          />
        </Field>
        <Field label="Date" required>
          <input
            type="date"
            name="date"
            required
            defaultValue={d.date}
            className="input"
          />
        </Field>
        <Field label="Bike" required>
          <input
            name="bikeName"
            required
            defaultValue={d.bikeName}
            placeholder="2023 Yamaha R7"
            className="input"
          />
        </Field>
        <Field label="Weather" required>
          <input
            name="weather"
            required
            defaultValue={d.weather}
            placeholder="Sunny, light wind"
            className="input"
          />
        </Field>
        <Field label="Temp (°C)">
          <input
            type="number"
            name="tempC"
            defaultValue={d.tempC ?? undefined}
            className="input"
          />
        </Field>
        <Field label="Best lap time">
          <input
            name="bestLapTime"
            defaultValue={d.bestLapTime ?? undefined}
            placeholder="1:42.3"
            className="input"
          />
        </Field>
        <Field label="Front tire pressure (psi)" required>
          <input
            type="number"
            step="0.1"
            name="tirePressureFrontPsi"
            required
            defaultValue={d.tirePressureFrontPsi}
            className="input"
          />
        </Field>
        <Field label="Rear tire pressure (psi)" required>
          <input
            type="number"
            step="0.1"
            name="tirePressureRearPsi"
            required
            defaultValue={d.tirePressureRearPsi}
            className="input"
          />
        </Field>
        <Field label="Fuel / mix">
          <input
            name="fuelMix"
            defaultValue={d.fuelMix ?? undefined}
            placeholder="93 octane pump gas"
            className="input"
          />
        </Field>
      </div>

      <Field label="Suspension notes">
        <textarea
          name="suspensionNotes"
          defaultValue={d.suspensionNotes ?? undefined}
          rows={3}
          className="input"
        />
      </Field>

      <Field label="General notes">
        <textarea
          name="generalNotes"
          defaultValue={d.generalNotes ?? undefined}
          rows={4}
          className="input"
        />
      </Field>

      <button
        type="submit"
        className="rounded-md bg-orange-500 hover:bg-orange-400 text-black font-semibold text-sm px-5 py-2.5 transition-colors"
      >
        {submitLabel}
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-neutral-300 mb-1">
        {label}
        {required && <span className="text-orange-400"> *</span>}
      </span>
      {children}
    </label>
  );
}
