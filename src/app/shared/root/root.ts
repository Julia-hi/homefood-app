import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet, TranslocoDirective],
  templateUrl: './root.html',
  styleUrl: './root.css',
})
export class Root {
  showNavbar = true;
  pageTitle = '';
}
