import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-devinette',
  imports: [FormsModule],
  templateUrl: './devinette.html',
  styleUrl: './devinette.css',
})
export class Devinette {
  nombreSecret: number = Math.floor(Math.random() * 100) + 1;
  nombreEssais: number = 0;
  message: string = '';
  proposition: number = 0;

  verifierProposition() {
    this.nombreEssais++;
    if (this.proposition < this.nombreSecret) {
      this.message = 'Trop petit !';
    } else if (this.proposition > this.nombreSecret) {
      this.message = 'Trop grand !';
    } else {
      this.message = `Bravo ! Vous avez trouvé le nombre en ${this.nombreEssais} essais.`;
    }
  }


recommencer() {
    this.nombreSecret = Math.floor(Math.random() * 100) + 1;
    this.nombreEssais = 0;
    this.message = '';
    this.proposition = 0;
  }
}


