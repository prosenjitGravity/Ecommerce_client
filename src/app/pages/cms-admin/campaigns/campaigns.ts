import { Component, OnInit, signal, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MediaService, Banner } from '../../../services/media.service';

@Component({
  selector: 'app-campaigns',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './campaigns.html',
  styleUrl: './campaigns.css',
})
export class Campaigns implements OnInit {
  @ViewChild('fileInputRef') fileInputRef!: ElementRef<HTMLInputElement>;

  banners = signal<Banner[]>([]);
  loadingBanners = signal(true);
  uploading = signal(false);
  successMsg = signal('');
  errorMsg = signal('');
  dragOver = signal(false);

  // Form fields — matching API: image, title, altText, displayOrder, isActive
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  formTitle = '';
  formAltText = '';
  formDisplayOrder = 1;
  formIsActive = true;

  readonly stats = [
    { label: 'Total Ad Clicks', value: '248,590', icon: 'ads_click', color: 'stat-blue' },
    { label: 'Conversion Rate', value: '3.42%', icon: 'trending_up', color: 'stat-orange' },
    { label: 'Campaign Revenue', value: '$52.1k', icon: 'payments', color: 'stat-green' },
  ];

  constructor(private mediaService: MediaService) { }

  ngOnInit(): void {
    this.loadBanners();
  }

  loadBanners(): void {
    this.loadingBanners.set(true);
    this.mediaService.getBanners().subscribe({
      next: (res) => {
        this.banners.set(res.data);
        this.loadingBanners.set(false);
      },
      error: () => this.loadingBanners.set(false),
    });
  }

  getBannerImageUrl(id: string): string {
    return this.mediaService.getBannerImageUrl(id);
  }

  triggerFilePick(): void {
    this.fileInputRef.nativeElement.click();
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) this.setFile(input.files[0]);
  }

  onDragOver(e: DragEvent): void {
    e.preventDefault();
    this.dragOver.set(true);
  }

  onDragLeave(): void {
    this.dragOver.set(false);
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragOver.set(false);
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith('image/')) this.setFile(file);
  }

  private setFile(file: File): void {
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => { this.previewUrl = e.target?.result as string; };
    reader.readAsDataURL(file);
    this.clearMessages();
  }

  clearMessages(): void {
    this.successMsg.set('');
    this.errorMsg.set('');
  }

  uploadBanner(): void {
    if (!this.selectedFile) { this.errorMsg.set('Please select an image.'); return; }
    if (!this.formTitle.trim()) { this.errorMsg.set('Title is required.'); return; }

    this.uploading.set(true);
    this.clearMessages();

    this.mediaService.uploadBanner(
      this.selectedFile,
      this.formTitle,
      this.formAltText,
      this.formDisplayOrder,
      this.formIsActive
    ).subscribe({
      next: () => {
        this.uploading.set(false);
        this.successMsg.set('Banner published successfully!');
        this.resetForm();
        this.loadBanners();
      },
      error: (err) => {
        this.uploading.set(false);
        this.errorMsg.set(err?.error?.message || 'Upload failed. Please try again.');
      },
    });
  }

  private resetForm(): void {
    this.selectedFile = null;
    this.previewUrl = null;
    this.formTitle = '';
    this.formAltText = '';
    this.formDisplayOrder = 1;
    this.formIsActive = true;
    if (this.fileInputRef) this.fileInputRef.nativeElement.value = '';
  }

  deleteBanner(id: string, e: Event): void {
    e.stopPropagation();
    if (!confirm('Delete this banner?')) return;
    this.mediaService.deleteBanner(id).subscribe({
      next: () => this.loadBanners(),
      error: () => this.errorMsg.set('Failed to delete banner.'),
    });
  }

  toggleActive(banner: Banner, e: Event): void {
    e.stopPropagation();
    this.mediaService.updateBanner(banner.id, { isActive: !banner.isActive }).subscribe({
      next: () => this.loadBanners(),
      error: () => { },
    });
  }
}
