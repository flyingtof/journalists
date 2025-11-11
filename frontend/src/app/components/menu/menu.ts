import {MediaMatcher} from '@angular/cdk/layout';
import { ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatNavList } from '@angular/material/list';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface MenuItem {
  label: string;
  route: string;
  icon?: string;
  children?: MenuItem[];
}

/** @title Responsive sidenav */
@Component({
  selector: 'app-menu',
  templateUrl: 'menu.html',
  styleUrls: ['menu.scss'],
  imports: [
    MatIconModule,
    MatSidenavModule,
    MatToolbarModule,
    RouterModule,
    CommonModule
  ]
})
export class Menu implements OnDestroy{
  mobileQuery: MediaQueryList;

  menuItems: MenuItem[] = [
    {label: 'Accueil', route: '', icon: 'home'},
    {label: 'Contacts', route: 'contacts', icon: 'person' },
    {label: 'Médias', route: 'medias', icon: 'campaign'},
    {label: 'Rubriques', route: 'sections', icon: 'list' },
  ];


  private readonly _mobileQueryListener: () => void;

  constructor(changeDetectorRef: ChangeDetectorRef, media: MediaMatcher) {
    this.mobileQuery = media.matchMedia('(max-width: 600px)');
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
  }

}
