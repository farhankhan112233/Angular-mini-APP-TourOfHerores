import { Component, OnInit } from '@angular/core';
import { Hero } from '../Interfaces/IHero';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroService } from '../Services/hero-service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-heroes',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './heroes.html',
  styleUrls: ['./heroes.css'],
})
export class HeroesComponent {
  heroes: Hero[] = [];

  constructor(private heroService: HeroService) {}

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes().subscribe((heroes) => (this.heroes = heroes));
  }
}
