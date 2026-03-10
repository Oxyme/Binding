import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  name = 'BMO';
  notification = 5;
  image = 'https://static.wikia.nocookie.net/adventuretime/images/1/1b/BMOGAME.png/revision/latest?cb=20150902082430&path-prefix=fr';
  username = 'Hello Angular';
  count = 0;
  Incremental() {
    this.count++;
  }
  isGreen = true;

  toggleColor() {
    this.isGreen = !this.isGreen;
  }
  size = 16;
  AddPixel() {
    this.size += 2;
  }
  nom = '';
  prenom = '';
  
  fontSize = 16;

  color = '#ffffff';
}
