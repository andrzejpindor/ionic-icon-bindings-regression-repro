import { Component, OnInit } from '@angular/core';
import { IonContent, IonIcon } from "@ionic/angular/standalone";

@Component({
  selector: 'app-foo-ion-content',
  templateUrl: './foo-ion-content.component.html',
  styleUrls: ['./foo-ion-content.component.scss'],
  imports: [IonIcon, IonContent],
})
export class FooIonContentComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
