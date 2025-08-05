import { inject, Injectable } from '@angular/core';
import { Hero } from '../Interfaces/IHero';
import { HEROES } from '../mock-heroes';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { MessageService } from './message-service';
@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private http = inject(HttpClient);
  constructor(private messageService: MessageService) {}

  getHeroes(): Observable<Hero[]> {
    const heroes = of(HEROES);

    return heroes;
  }
  getHero(id: number): Observable<Hero> {
    const hero = HEROES.find((h) => h.id === id)!;
    this.messageService.add(`You Selected Hero With Id : ${id}`);
    return of(hero);
  }
}
