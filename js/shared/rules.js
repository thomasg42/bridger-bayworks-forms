// The same checks run on the phone and again in the Worker.

const one = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

export const STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');

export function phoneDigits(v) {
  const d = String(v ?? '').replace(/\D/g, '');
  return d.length === 11 && d[0] === '1' ? d.slice(1) : d;
}

export const prettyPhone = (d) => (/^\d{10}$/.test(d) ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d);

export function cleanContact(raw = {}) {
  const c = {
    first_name: one(raw.first_name, 60),
    last_name: one(raw.last_name, 60),
    email: one(raw.email, 160).toLowerCase(),
    phone: phoneDigits(raw.phone),
    street: one(raw.street, 160),
    city: one(raw.city, 80),
    state: one(raw.state, 2).toUpperCase(),
    zip: one(raw.zip, 10),
    vehicle: one(raw.vehicle, 100),
    plate: one(raw.plate, 20).toUpperCase(),
  };
  const errors = {};
  if (!c.first_name) errors.first_name = 'Please add your first name.';
  if (!c.last_name) errors.last_name = 'Please add your last name.';
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/.test(c.email)) errors.email = 'That email does not look right.';
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(c.phone)) errors.phone = 'Please enter a 10 digit phone number.';
  if (c.street.length < 4) errors.street = 'Please add your street address.';
  if (!c.city) errors.city = 'Please add your city.';
  if (!STATES.includes(c.state)) errors.state = 'Please pick your state.';
  if (!/^\d{5}(-\d{4})?$/.test(c.zip)) errors.zip = 'Please enter a 5 digit ZIP code.';
  if (c.vehicle.length < 3) errors.vehicle = 'Please add the year, make and model.';
  if (!c.plate) errors.plate = 'Please add the plate, or type NONE.';
  return { contact: c, errors };
}

const ZONE = 'America/Denver';
export const longDate = (iso) => new Intl.DateTimeFormat('en-US', { timeZone: ZONE, month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(iso));
export const clockTime = (iso) => new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(new Date(iso));
export const dateTime = (iso) => new Intl.DateTimeFormat('en-US', { timeZone: ZONE, month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(new Date(iso));
