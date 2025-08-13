import { Component, OnInit } from '@angular/core';
import { IonIcon } from "@ionic/angular/standalone";

@Component({
  selector: 'app-foo',
  templateUrl: './foo.component.html',
  styleUrls: ['./foo.component.scss'],
  imports: [IonIcon]
})
export class FooComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
