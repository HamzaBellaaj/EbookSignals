import { Injectable, signal, computed } from '@angular/core';
import { IEbook } from './iebook';

@Injectable({
  providedIn: 'root'
})
export class EbookService {
  private ebooksData = signal<IEbook[]>([
    { id: 1, title: 'Atomic Habits', author: 'James Clear', price: 30 },
    { id: 2, title: 'The slight edge', author: 'Jeff Olsen', price: 14.99 }
  ]);

  // Signal public exposant les ebooks
  ebooks = computed(() => this.ebooksData());

  getEbooks(): IEbook[] {
    return [...this.ebooksData()];
  }

  getLastId(): number {
    const all = this.ebooksData();
    return all.length > 0 ? all[all.length - 1].id : 0;
  }

  addEbook(ebook: IEbook): void {
    this.ebooksData.update(ebks => [...ebks, ebook]);
  }

  getEbookById(id: number): IEbook | undefined {
    return this.ebooksData().find(ebook => ebook.id === id);
  }

  editEbook(ebook: IEbook): void {
    this.ebooksData.update(ebks =>
      ebks.map(e => (e.id === ebook.id ? ebook : e))
    );
  }

  deleteEbook(id: number): void {
    this.ebooksData.update(ebks => ebks.filter(e => e.id !== id));
  }
}
