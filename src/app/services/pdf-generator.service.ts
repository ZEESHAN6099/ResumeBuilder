import { ElementRef, Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Injectable({
  providedIn: 'root',
})
export class PdfGeneratorService {
  private resumeElement!: HTMLElement;

  setResumeElement(element: ElementRef): void {
    if (!element) {
      throw new Error('Element does not exists!');
    }
    this.resumeElement = element.nativeElement;
  }

  generateResume(fileName: string = 'resume.pdf'): void {
    if (!this.resumeElement) {
      throw new Error('Resume element is not set!');
    }

    const originalWidth = this.resumeElement.offsetWidth;
    const originalHeight = this.resumeElement.offsetHeight;

    html2canvas(this.resumeElement, {
      useCORS: true,
      logging: false,
      allowTaint: true,
      // backgroundColor: '#ffffff',
      width: originalWidth * 2,
      height: originalHeight * 2,
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = 210;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(fileName);
    });
  }
}
