export const TYPES = ['home', 'apartment', 'hotel', 'other-business'];
export function validate(body) {
  const text = (v) => (typeof v === 'string' ? v.trim() : '');
  const data = Object.fromEntries(['name', 'method', 'contact', 'propertyType'].map((k) => [k, text(body?.[k])]));
  const errors = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = 'Enter your name (2 to 80 characters).';
  if (!['phone', 'email'].includes(data.method)) errors.method = 'Choose phone or email.';
  if (data.method === 'email') {
    if (data.contact.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.contact)) errors.contact = 'Enter an email like name@example.com.';
  } else {
    const digits = data.contact.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(digits)) errors.contact = 'Enter a 10-digit Indian mobile number.';
    else data.contact = digits;
  }
  if (!TYPES.includes(data.propertyType)) errors.propertyType = 'Choose your property type.';
  return { data, errors, ok: Object.keys(errors).length === 0 };
}
