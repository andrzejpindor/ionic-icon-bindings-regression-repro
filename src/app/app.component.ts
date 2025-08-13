import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooComponent } from './foo/foo.component';
import { FooIonContentComponent } from './foo-ion-content/foo-ion-content.component';
import { PopoverController, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  imports: [IonButton, RouterOutlet, FooComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'ionic-stencil';

  private popoverCtrl = inject(PopoverController);

  async openInPopoverNoIonContent() {
    const popover = await this.popoverCtrl.create({
      component: FooComponent,
    });

    await popover.present();
  }

  async openInPopoverWithIonContent() {
    const popover = await this.popoverCtrl.create({
      component: FooIonContentComponent,
    });

    await popover.present();
  }
}
