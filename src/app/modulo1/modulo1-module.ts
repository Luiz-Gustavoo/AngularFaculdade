import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Olamundo } from '../olamundo/olamundo';
import {Meucomponente} from '../meucomponente/meucomponente';



@NgModule({
  declarations: [
    Olamundo, Meucomponente
  ],
  imports: [
    CommonModule
  ]
})
export class Modulo1Module { }
