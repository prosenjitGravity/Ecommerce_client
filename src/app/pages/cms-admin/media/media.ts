import { Component, OnInit, signal, computed, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MediaService, Banner } from '../../../services/media.service';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './media.html',
  styleUrl: './media.css',
})
export class Media implements OnInit {
  @ViewChild('fileRef') fileRef!: ElementRef<HTMLInputElement>;

  banners = signal<Banner[]>([]);
  loading = signal(true);
  selected = signal<Banner | null>(null);
  uploading = signal(false);
  successMsg = signal('');
  errorMsg = signal('');
  dragOver = signal(false);

  selectedFile: File | null = null;
  previewUrl: string | null = null;
  formTitle = '';
  formAltText = '';
  formDisplayOrder = 1;
  formIsActive = true;

  totalSize = computed(() => `${this.banners().length * 240}KB`);

  constructor(private mediaService: MediaService) { }

  ngOnInit(): void {
    this.loadBanners();
  }

  loadBanners(): void {
    this.loading.set(true);
    this.mediaService.getBanners().subscribe({
      next: (response) => { this.banners.set(response.data); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  selectBanner(b: Banner): void {
    this.selected.set(b);
  }

  getBannerImageUrl(id: string): string {
    return this.mediaService.getBannerImageUrl(id);
  }

  triggerFilePick(): void { this.fileRef.nativeElement.click(); }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) this.setFile(input.files[0]);
  }

  onDragOver(e: DragEvent): void { e.preventDefault(); this.dragOver.set(true); }
  onDragLeave(): void { this.dragOver.set(false); }
  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragOver.set(false);
    const f = e.dataTransfer?.files?.[0];
    if (f && f.type.startsWith('image/')) this.setFile(f);
  }

  private setFile(file: File): void {
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => { this.previewUrl = e.target?.result as string; };
    reader.readAsDataURL(file);
    this.clearMsgs();
  }

  clearMsgs(): void { this.successMsg.set(''); this.errorMsg.set(''); }

  upload(): void {
    if (!this.selectedFile) { this.errorMsg.set('Please select a file.'); return; }
    if (!this.formTitle.trim()) { this.errorMsg.set('Title is required.'); return; }
    this.uploading.set(true);
    this.clearMsgs();
    this.mediaService.uploadBanner(
      this.selectedFile, this.formTitle, this.formAltText,
      this.formDisplayOrder, this.formIsActive
    ).subscribe({
      next: () => {
        this.uploading.set(false);
        this.successMsg.set('Asset deployed successfully!');
        this.resetForm();
        this.loadBanners();
      },
      error: (err) => {
        this.uploading.set(false);
        this.errorMsg.set(err?.error?.message || 'Upload failed.');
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
    if (this.fileRef) this.fileRef.nativeElement.value = '';
  }

  deleteBanner(id: string, e: Event): void {
    e.stopPropagation();
    if (!confirm('Delete this asset?')) return;
    this.mediaService.deleteBanner(id).subscribe({
      next: () => {
        if (this.selected()?.id === id) this.selected.set(null);
        this.loadBanners();
      },
      error: () => this.errorMsg.set('Delete failed.'),
    });
  }

  formatDate(dateStr?: string): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}
