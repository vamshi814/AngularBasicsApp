import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { FirstComponent } from "./first-component/first-component";
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [ FirstComponent, FormsModule],
  templateUrl: 'app.html',
  styleUrls: ['app.css']
})
export class App {
  protected readonly title = signal('AngularBasicsApp');
}
