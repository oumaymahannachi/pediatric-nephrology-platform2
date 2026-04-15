export interface Consultation {
  id: number;
  patientId: string;
  medecinId: string;
  dateRendezVous: string;
  motifConsultation?: string;
  observationsCliniques?: string;
  diagnostic?: string;
  recommandations?: string;
  compteRendu?: string;
  statut: StatutConsultation;
  createdAt: string;
  updatedAt: string;
}

export enum StatutConsultation {
  PLANIFIEE = 'PLANIFIEE',
  EN_COURS = 'EN_COURS',
  TERMINEE = 'TERMINEE',
  ANNULEE = 'ANNULEE'
}

export interface Examen {
  id: number;
  patientId: string;
  medecinId: string;
  consultationId?: string;
  typeExamen: TypeExamen;
  nomExamen: string;
  dateExamen: string;
  resultats?: string;
  interpretation?: string;
  laboratoire?: string;
  fichierUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export enum TypeExamen {
  ANALYSE_SANGUINE = 'ANALYSE_SANGUINE',
  ANALYSE_URINAIRE = 'ANALYSE_URINAIRE',
  IMAGERIE_MEDICALE = 'IMAGERIE_MEDICALE',
  BIOPSIE_RENALE = 'BIOPSIE_RENALE',
  AUTRE = 'AUTRE'
}

export interface Dialyse {
  id: number;
  patientId: string;
  medecinId: string;
  consultationId?: string;
  dateSeance: string;
  typeDialyse: TypeDialyse;
  parametres?: ParametresTechniques;
  accesVasculaire?: string;
  complications?: string;
  observations?: string;
  statut: StatutDialyse;
  createdAt: string;
  updatedAt: string;
}

export enum TypeDialyse {
  HEMODIALYSE = 'HEMODIALYSE',
  DIALYSE_PERITONEALE = 'DIALYSE_PERITONEALE'
}

export enum StatutDialyse {
  PLANIFIEE = 'PLANIFIEE',
  EN_COURS = 'EN_COURS',
  TERMINEE = 'TERMINEE',
  ANNULEE = 'ANNULEE'
}

export interface ParametresTechniques {
  dureeSeance?: number;
  debitSanguin?: number;
  debitDialysat?: number;
  ultrafiltration?: number;
  anticoagulation?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface DossierApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
