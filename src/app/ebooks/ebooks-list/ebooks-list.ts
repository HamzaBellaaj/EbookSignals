import { Component } from '@angular/core';
import { EbookService } from '../ebook-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ebooks-list',
  standalone: false,
  templateUrl: './ebooks-list.html',
  styleUrl: './ebooks-list.css'
})
export class EbooksList {
  constructor(public ebookSrvc: EbookService, private router: Router) {}

  get ebooks() {
    return this.ebookSrvc.ebooks;
  }

  deleteEbook(id: number): void {
    if (confirm('Are you sure to delete this ebook?')) {
      this.ebookSrvc.deleteEbook(id);
      this.router.navigate(['/ebooks']);
    }
  }
}
