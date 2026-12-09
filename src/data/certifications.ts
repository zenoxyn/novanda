import type { Certification } from '../types';

export const CERTIFICATIONS: Certification[] = [];

export function hasPublicCertifications(): boolean {
  return CERTIFICATIONS.some((c) => c.visibility === 'public');
}

export function getPublicCertificationsByGroup(): Record<
  string,
  Certification[]
> {
  const publicCerts = CERTIFICATIONS.filter((c) => c.visibility === 'public');
  const groups: Record<string, Certification[]> = {};
  publicCerts.forEach((cert) => {
    if (!groups[cert.group]) groups[cert.group] = [];
    groups[cert.group].push(cert);
  });
  return groups;
}
