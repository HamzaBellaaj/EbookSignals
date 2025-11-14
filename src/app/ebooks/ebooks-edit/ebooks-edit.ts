import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IEbook } from '../iebook';
import { EbookService } from '../ebook-service';

@Component({
  selector: 'app-ebooks-edit',
  standalone: false,
  templateUrl: './ebooks-edit.html',
  styleUrl: './ebooks-edit.css'
})
export class EbooksEdit implements OnInit {
  ebook = signal<IEbook | undefined>(undefined);

  constructor(
    private activatedRoute: ActivatedRoute,
    private service: EbookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      const foundEbook = this.service.getEbookById(+id);
      if (foundEbook) {
        this.ebook.set({ ...foundEbook });
      }
    }
  }

  editEbook(): void {
    const currentEbook = this.ebook();
    if (currentEbook) {
      this.service.editEbook(currentEbook);
      this.router.navigate(['/ebooks']);
    }
  }
}
