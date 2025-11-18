import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCarouselComponent } from "@/app/shared/components/product-carousel/product-carousel.component";
import { ProductService } from '@/app/core/services/product.service';
import { ICategory } from '@/app/core/models/category.model';
import { forkJoin, map } from 'rxjs';

interface CategoryWithProducts {
  category: ICategory;
  productIds: number[];
}

@Component({
  selector: 'app-category-preview',
  standalone: true,
  imports: [CommonModule, ProductCarouselComponent],
  templateUrl: './category-preview.component.html',
  styleUrls: ['./category-preview.component.scss']
})
export class CategoryPreviewComponent implements OnInit {
  categoriesWithProducts: CategoryWithProducts[] = [];
  isLoading = true;
  selectedCategoryId: number | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadCategoriesAndProducts();
  }

  loadCategoriesAndProducts(): void {
    this.isLoading = true;

    this.productService.getMainCategories().subscribe({
      next: (categories) => {
        // Cargar productos para cada categoría usando forkJoin
        const productObservables = categories.map(category =>
          this.productService.getProductIdsSummaryByCategory(category.id).pipe(
            map(productIds => ({
              category,
              productIds: productIds || []
            }))
          )
        );

        if (productObservables.length === 0) {
          this.isLoading = false;
          return;
        }

        forkJoin(productObservables).subscribe({
          next: (results) => {
            this.categoriesWithProducts = results;
            // Seleccionar la primera categoría por defecto
            if (this.categoriesWithProducts.length > 0) {
              this.selectedCategoryId = this.categoriesWithProducts[0].category.id;
            }
            this.isLoading = false;
          },
          error: (error) => {
            console.error('Error al cargar productos por categoría:', error);
            this.isLoading = false;
          }
        });
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
        this.isLoading = false;
      }
    });
  }

  selectCategory(categoryId: number): void {
    this.selectedCategoryId = categoryId;
  }

  getSelectedCategoryProducts(): number[] {
    const selected = this.categoriesWithProducts.find(
      item => item.category.id === this.selectedCategoryId
    );
    return selected?.productIds || [];
  }
}

