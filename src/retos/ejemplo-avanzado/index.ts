/**
 * Ejemplo: Validador de Email
 * Este archivo muestra patrones más avanzados
 */

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function getDomain(email: string): string | null {
  if (!isValidEmail(email)) return null;
  return email.split('@')[1];
}

export class EmailValidator {
  private blockedDomains: Set<string>;

  constructor(blockedDomains: string[] = []) {
    this.blockedDomains = new Set(blockedDomains);
  }

  validate(email: string): {
    isValid: boolean;
    domain: string | null;
    isBlocked: boolean;
    errors: string[];
  } {
    const errors: string[] = [];
    const isValid = isValidEmail(email);
    const domain = getDomain(email);
    const isBlocked = domain ? this.blockedDomains.has(domain) : false;

    if (!isValid) errors.push('Email format is invalid');
    if (isBlocked) errors.push('Domain is blocked');

    return {
      isValid: isValid && !isBlocked,
      domain,
      isBlocked,
      errors,
    };
  }
}
