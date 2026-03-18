import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Product } from '../../models/product';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../services/product-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  protected readonly code = input<string>();
  private readonly codeNumber = computed(() => Number.parseInt(this.code() ?? '0'));

  protected readonly product = signal<Product | undefined>(undefined);

  ngOnInit(): void {
    this.productService.getProductByCode(this.codeNumber())
      .subscribe({
        next: product => {
          this.product.set(product);
        },
        error: error => {
          console.error("Error al comsultar el item:", this.codeNumber());
        }
      });
  }

  onBack() {
    this.router.navigateByUrl("/products");
  }
}
