import { Injectable } from "@angular/core";
import { Product } from "../models/product";
import { StorageService } from "../../../shared/services/storage.service";
import { delay, Observable, of } from "rxjs";

// RXJS -> Reactive JavaScript

@Injectable({
    providedIn: "root"
})
export class ProductService {

    private products: Product[];

    constructor(private readonly storage: StorageService) {
        this.products = storage.getProducts();
    }

    getAllProducts(): Observable<Product[]> {
        return of(this.products)
            .pipe(
                delay(3000)
            );
    }

    getProductByCode(code: number): Observable<Product | undefined> {
        return of(this.products
            .find(p => p.code === code))
            .pipe(
                delay(3000)
            );
    }

    createProduct(item: Product): Observable<Product> {
        // agregar el producto al final de la lista

        this.products = [...this.products, item];
        this.saveAll();

        // retornar el producto
        return of(item)
            .pipe(
                delay(3000)
            );
    }

    updateProduct(code: number, item: Product): Observable<Product | undefined> {
        const product = this.products.find(p => p.code === code);

        if (product) {
            product.name = item.name;
            product.description = item.description;
            product.price = item.price;
            product.imageUrl = item.imageUrl;
        }

        this.saveAll();

        return of(product)
            .pipe(
                delay(3000)
            );
    }

    deleteProduct(code: number): Observable<void> {
        this.products = this.products.filter(p => p.code !== code);
        this.saveAll();

        return of()
            .pipe(
                delay(3000)
            );
    }

    private saveAll(): void {
        this.storage.saveProducts(this.products);
    }
}