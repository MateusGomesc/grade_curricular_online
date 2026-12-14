import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import Periodo from '../../models/periodo';
import Materia from '../../models/materia';
import StatusMateria from '../../models/statusMateria';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-enfermagem',
  imports: [NgClass],
  templateUrl: './enfermagem.html',
  styleUrl: './enfermagem.scss',
})
export class Enfermagem implements OnInit {
  private url = '/enfermagem.json';
  periodos: Periodo[] = [];
  StatusMateria = StatusMateria;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.http.get<Record<string, Materia[]> | Periodo[]>(this.url).subscribe({
      next: (data) => {
        const lista: Periodo[] = Array.isArray(data)
          ? data
          : Object.entries(data).map(([numeroPeriodo, materias]) => ({
              titulo: Number(numeroPeriodo),
              materias: Array.isArray(materias) ? materias : [],
            }));

        this.periodos = lista;
        this.atualizarStatusBloqueio();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Erro ao carregar os períodos:', error);
      },
    });
  }

  private atualizarStatusBloqueio(): void {
    const todasMaterias = this.periodos.flatMap((p) => p.materias ?? []);
    const cursadasIds = new Set(
      todasMaterias
        .filter((m) => m.status === StatusMateria.Cursada)
        .map((m) => Number(m.id))
    );

    for (const materia of todasMaterias) {
      const rawPreReqs =
        (materia as Materia & { preRequisitos?: Array<number | string> }).preRequisito ??
        (materia as Materia & { preRequisitos?: Array<number | string> }).preRequisitos ??
        [];
      const preReqs = rawPreReqs.map((id) => Number(id));

      if (preReqs.length === 0) {
        if (materia.status !== StatusMateria.Cursada) {
          materia.status = StatusMateria.Pendente;
        }
        continue;
      }

      const todosCumpridos = preReqs.every((reqId) => cursadasIds.has(reqId));
      if (todosCumpridos) {
        if (materia.status !== StatusMateria.Cursada) {
          materia.status = StatusMateria.Pendente;
        }
      } else {
        materia.status = StatusMateria.Bloqueada;
      }
    }
  }

  handleClickMateria(materia: Materia): void {
    if (materia.status === StatusMateria.Bloqueada) {
      return;
    }

    materia.status =
      materia.status === StatusMateria.Pendente
        ? StatusMateria.Cursada
        : StatusMateria.Pendente;

    this.atualizarStatusBloqueio();
    this.cdr.markForCheck();
  }

  getCorCardMateria(materia: Materia): string {
    switch (materia.status) {
      case StatusMateria.Pendente:
        return 'bg-4';
      case StatusMateria.Cursada:
        return 'bg-success';
      case StatusMateria.Bloqueada:
        return 'bg-danger';
      default:
        return 'bg-4';
    }
  }
}