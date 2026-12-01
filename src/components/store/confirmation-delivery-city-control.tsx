import { fieldClass, selectClass } from "@/components/store/confirmation-shared";

export function ConfirmationDeliveryCityControl({
  department,
  city,
  setCity,
  cities,
}: {
  department: string;
  city: string;
  setCity: (value: string) => void;
  cities: string[];
}) {
  if (department && cities.length > 0) {
    return (
      <select
        id="city"
        name="city"
        required
        autoComplete="address-level2"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        className={selectClass}
      >
        <option value="">Elegir</option>
        {cities.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    );
  }
  return (
    <input
      id="city"
      name="city"
      required
      autoComplete="address-level2"
      value={city}
      onChange={(event) => setCity(event.target.value)}
      className={fieldClass}
    />
  );
}
