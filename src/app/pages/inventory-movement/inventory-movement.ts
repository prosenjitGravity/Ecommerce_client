import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-inventory-movement',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inventory-movement.html',
  styleUrl: './inventory-movement.css',
})
export class InventoryMovement implements OnInit {
  movementForm!: FormGroup;
  isSubmitting = false;

  constructor(private fb: FormBuilder, private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.movementForm = this.fb.group({
      product_id: [1, Validators.required],
      warehouse_id: [1, Validators.required],
      master_category_id: [1, Validators.required],
      quantity: [50, [Validators.required, Validators.min(1)]],
      movement_type: ['inbound', Validators.required],
      reason: ['new_stock', Validators.required],
      reference_id: [101, Validators.required],
      reference_type: ['purchase_order', Validators.required],
      notes: ['Dell XPS 15 — first batch from supplier'],
      performed_by: [5, Validators.required]
    });
  }

  onSubmit(): void {
    if (this.movementForm.valid) {
      this.isSubmitting = true;
      const payload = this.movementForm.value;
      console.log('Submitting movement payload:', payload);
      
      this.inventoryService.logMovement(payload).subscribe({
        next: (response) => {
          this.isSubmitting = false;
          alert('Inventory movement submitted successfully!');
          this.movementForm.reset();
        },
        error: (err) => {
          this.isSubmitting = false;
          alert('Failed to submit inventory movement. Check console for details.');
          console.error(err);
        }
      });
    } else {
      this.movementForm.markAllAsTouched();
    }
  }
}
