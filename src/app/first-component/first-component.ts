import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-first-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './first-component.html',
  styleUrls: ['./first-component.css'],
})
export class FirstComponent {

  UserName : string = "Superman";
  supermanName : string = "Clark Kent";

  Power : number = 1000;
  
  myimage : string = "https://upload.wikimedia.org/wikipedia/en/3/35/Supermanflying.png";

  
  increasePower(){
    this.Power += 1000;
    console.log("Power increased to " + this.Power);
  }
}
