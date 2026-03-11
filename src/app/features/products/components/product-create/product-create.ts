import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-product-create',
  imports: [ReactiveFormsModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css',
})
export class ProductCreate {
  private readonly formBuilder = inject(FormBuilder);

  protected productForm = this.formBuilder.group({
    code: [0, [Validators.required, Validators.min(0)]],
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(100)]],
    description: '',
    imageUrl: ['', [Validators.required]]
  });


  onSubmit() {
    alert(JSON.stringify(this.productForm.value));
  }
}
