import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Olamundo } from './olamundo/olamundo';
import { Tchaumundo } from './tchaumundo/tchaumundo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Olamundo, Tchaumundo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto1');
}
