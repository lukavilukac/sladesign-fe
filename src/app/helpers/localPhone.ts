const MIN_LOCAL_DIGITS = 7;

// The form shows the country code in front of the field and the API puts the two together, so the number itself
// must not repeat the code or keep the leading zero: 381691112222, +381 69 111 2222 and 0691112222 are all 691112222.
export const localPhone = (phone: string, countryCode: string): string => {
    const number = phone.replace(/[\s()/.-]/g, '');
    const digits = number.replace(/^(\+|00)/, '');
    const rest = digits.slice(countryCode.length).replace(/^0/, '');

    // A short rest means the digits belong to the number, as in the landline 038 1234567.
    if (digits.startsWith(countryCode) && rest.length >= MIN_LOCAL_DIGITS) return rest;

    // A number of another country stays as written.
    return digits === number ? number.replace(/^0/, '') : number;
};
