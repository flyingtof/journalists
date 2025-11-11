import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Menu } from './components/menu/menu';

@Component({
  selector: 'app-root',
  imports: [Menu, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
