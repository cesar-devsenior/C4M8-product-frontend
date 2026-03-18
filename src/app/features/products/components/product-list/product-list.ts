import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Product } from '../../models/product';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ProductService } from '../../services/product-service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DecimalPipe, RouterLink, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly searchText = signal('');

  private readonly allProducts = signal<Product[]>([]);
  protected readonly products = computed(() => {
    if (this.searchText() === '') {
      return this.allProducts();
    } else {
      return this.allProducts()
        .filter(p => p.name.toLowerCase().includes(this.searchText().toLowerCase())
                     || p.code.toString().includes(this.searchText())
                     || p.price.toString().includes(this.searchText()));
    }
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts() {
    this.loading.set(true);
    this.productService.getAllProducts()
      .subscribe({
        next: (data) => {
          this.loading.set(false);
          this.allProducts.set(data);
        },
        error: (error) => {
          this.loading.set(false);
          console.error('Ocurrrio un error al listar los productos;', error);
        }
      });


    // const list = this.productService.getAllProducts();
    // this.allProducts.set(list);
  }

  // onSearch() {
  //   const filtered = this.allProducts()
  //     .filter(p => p.name.toLowerCase().includes(this.searchText().toLowerCase()))
  //   this.products.set(filtered);
  // }

  onView(product: Product) {
    this.router.navigate(["products", product.code]);
  }

  onDelete(code: number) {
    //Verificar si está seguro en eliminar
    if (confirm(`Está seguro en eliminar el producto ${code}?`)) {
      this.productService.deleteProduct(code);
      this.loadProducts();
    }
  }
}
