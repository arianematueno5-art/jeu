import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Devinette } from "./devinette/devinette";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Devinette],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jeu');
}
