import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toast } from './layout/toast/toast';
import { PageHistory } from './services/page-history';


@Component({
  imports: [RouterOutlet, Toast],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  /** Starts the page history, so the back arrow of the help and legal pages knows the last page. */
  constructor() {
    inject(PageHistory);
  }
}
