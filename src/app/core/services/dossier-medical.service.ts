import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Consultation, Examen, Dialyse,
  DossierApiResponse, PageResponse
} from '../models/dossier-medical.models';

@Injectable({ providedIn: 'root' })
export class DossierMedicalService {
  private readonly BASE = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // Consultations
  getConsultationsPatient(patientId: string, page = 0, size = 10): Observable<DossierApiResponse<PageResponse<Consultation>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<DossierApiResponse<PageResponse<Consultation>>>(
      `${this.BASE}/consultations/patient/${patientId}`, { params }
    );
  }

  // Examens
  getExamensPatient(patientId: string, page = 0, size = 10): Observable<DossierApiResponse<PageResponse<Examen>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<DossierApiResponse<PageResponse<Examen>>>(
      `${this.BASE}/examens/patient/${patientId}`, { params }
    );
  }

  // Dialyses
  getDialysesPatient(patientId: string, page = 0, size = 10): Observable<DossierApiResponse<PageResponse<Dialyse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<DossierApiResponse<PageResponse<Dialyse>>>(
      `${this.BASE}/dialyses/patient/${patientId}`, { params }
    );
  }
}
