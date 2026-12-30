import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.scss',
})
export class Breadcrumbs implements OnInit {
  protected currentLabel = 'inicio';

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      let child = this.route.firstChild;
      while (child?.firstChild){
        child = child.firstChild;
      }
      // Lee la propiedad 'breadcrumb' que se define en app.routes.ts
      this.currentLabel = child?.snapshot.data['breadcrumb'] || 'Gestión';
    });
  }

}
