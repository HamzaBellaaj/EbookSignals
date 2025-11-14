import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { EbookService } from '../ebook-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ebooks-add',
  standalone: false,
  templateUrl: './ebooks-add.html',
  styleUrl: './ebooks-add.css'
})
export class EbooksAdd {
  constructor(private ebooksrvc: EbookService, private router: Router) {}

  addEbook(f: NgForm): void {
    if (f.invalid) {
      return;
    }

    const newEbook = {
      id: this.ebooksrvc.getLastId() + 1,
      title: f.value.title,
      author: f.value.author,
      price: +f.value.price
    };

    this.ebooksrvc.addEbook(newEbook);
    this.router.navigate(['/ebooks']);
  }
}
