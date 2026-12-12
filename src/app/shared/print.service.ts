import { DOCUMENT, Injectable, inject } from '@angular/core';
import { closeModal } from './behaviors/modal';

/** Prints only the contents of one product sheet (replaces the old printDiv()). */
@Injectable({ providedIn: 'root' })
export class PrintService {
  private readonly document = inject(DOCUMENT);

  print(areaId: string, documentName: string, modalId: string): void {
    const doc = this.document;
    const area = doc.getElementById(areaId);
    if (!area) return;

    const sheet = doc.createElement('div');
    sheet.className = 'print-sheet';
    sheet.innerHTML = area.innerHTML;
    doc.body.appendChild(sheet);

    const title = doc.title;
    doc.title = documentName; // used as the suggested PDF file name
    doc.body.classList.add('printing');
    window.print();
    doc.body.classList.remove('printing');
    doc.title = title;
    sheet.remove();

    const modal = doc.getElementById(modalId);
    if (modal) closeModal(modal);
  }
}
