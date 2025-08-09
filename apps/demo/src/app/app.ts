import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { Hero } from '@acme/ui';

@Component({
  imports: [NxWelcome, RouterModule, Hero],
  selector: 'app-root',
  template: `
    <lib-hero
      title="Welcome demo"
      subtitle="Build something amazing today"
      cta="Get Started"
    ></lib-hero>
  `,
  styleUrl: './app.css',
})
export class App {
  protected title = 'demo';
}
