import { CommonModule, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [NgIf,CommonModule, RouterOutlet],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  username: string | null = '';
  sidebarOpen = true;

  constructor(private router: Router) {}

  ngOnInit() {
    this.username = localStorage.getItem('username') || 'Admin';
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }
}