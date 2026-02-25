import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../../services/cart.service';
import { LoginService } from '../../services/login.service';
import { Product } from '../../../models/product.model';
import { Category } from '../../../models/category.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  selectedCategory = 'All';
  searchQuery = '';
  loading = true;
  selectedProduct: Product | null = null;
  editingProduct: Product | null = null;
  minPrice?: number;
  maxPrice?: number;
  currentPage = 1;
  pageSize = 12;
  isAdmin = false;
  productQuantities: { [key: number]: number } = {};

  constructor(
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private loginService: LoginService
  ) {}

  ngOnInit() {
    this.loadCategories();
    // Load products after categories are loaded
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        const mappedCategories = data.map(c => ({
          categoryId: c.categoryId || c.CategoryId || 0,
          categoryName: c.categoryName || c.CategoryName || ''
        }));
        this.categories = [{ categoryId: 0, categoryName: 'All' }, ...mappedCategories];
        this.selectedCategory = 'All';
        // Now load products
        this.loadProducts();
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.categories = [
          { categoryId: 0, categoryName: 'All' },
          { categoryId: 1, categoryName: 'Analytics' },
          { categoryId: 2, categoryName: 'E-commerce' }
        ];
        this.selectedCategory = 'All';
        this.loadProducts();
      }
    });
    
    const user = this.loginService.getCurrentUser();
    this.isAdmin = user?.IsAdmin || user?.isAdmin || false;
  }

  loadCategories() {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        console.log('Categories loaded:', data);
        const mappedCategories = data.map(c => ({
          categoryId: c.categoryId || c.CategoryId || 0,
          categoryName: c.categoryName || c.CategoryName || ''
        }));
        this.categories = [{ categoryId: 0, categoryName: 'All' }, ...mappedCategories];
        this.selectedCategory = 'All';
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        // Load dummy categories
        this.categories = [
          { categoryId: 0, categoryName: 'All' },
          { categoryId: 1, categoryName: 'Analytics' },
          { categoryId: 2, categoryName: 'E-commerce' }
        ];
        this.selectedCategory = 'All';
      }
    });
  }

  loadProducts() {
    console.log('=== LOADING PRODUCTS ===');
    this.loading = true;
    
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        console.log('✅ Products loaded successfully!');
        console.log('Number of products:', data.length);
        console.log('First product structure:', data[0]);
        
        // Map category names to products
        this.products = data.map(product => {
          const categoryId = product.categoryId || product.CategoryId;
          const category = this.categories.find(c => c.categoryId === categoryId);
          return {
            ...product,
            categoryName: category?.categoryName || product.categoryName || product.CategoryName || '',
            CategoryName: category?.categoryName || product.categoryName || product.CategoryName || ''
          };
        });
        
        console.log('Products with categories:', this.products[0]);
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading products:', error);
        alert('Failed to load products from database. Please check if the server is running.');
        this.loading = false;
      }
    });
  }

  filterByCategory(categoryName: string) {
    console.log('Filtering by category:', categoryName);
    console.log('Products:', this.products.map(p => ({
      name: p.productName || p.ProductName,
      category: p.categoryName || p.CategoryName
    })));
    this.selectedCategory = categoryName;
    this.currentPage = 1;
  }

  get filteredProducts() {
    let filtered = this.products;
    
    if (this.selectedCategory !== 'All') {
      filtered = filtered.filter(p => {
        const catName = (p.categoryName || p.CategoryName || '').trim();
        const selectedCat = this.selectedCategory.trim();
        console.log(`Comparing: "${catName}" === "${selectedCat}"`, catName === selectedCat);
        return catName === selectedCat;
      });
      console.log('Filtered products count:', filtered.length);
    }
    
    if (this.searchQuery) {
      filtered = filtered.filter(p => {
        const name = p.productName || p.ProductName || '';
        const desc = p.productDescreption || p.ProductDescreption || '';
        return name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
               desc.toLowerCase().includes(this.searchQuery.toLowerCase());
      });
    }
    
    return filtered;
  }

  get paginatedProducts() {
    const filtered = this.filteredProducts;
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return filtered.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      window.scrollTo(0, 0);
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      window.scrollTo(0, 0);
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
    window.scrollTo(0, 0);
  }

  selectProduct(product: Product) {
    this.selectedProduct = product;
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    const productId = product.productId || product.ProductId;
    const quantity = productId ? (this.productQuantities[productId] || 1) : 1;
    
    for (let i = 0; i < quantity; i++) {
      this.cartService.addToCart(product);
    }
    
    alert(`${quantity} item(s) added to cart!`);
    if (productId) this.productQuantities[productId] = 1;
  }

  increaseQuantity(product: Product, event: Event) {
    event.stopPropagation();
    const productId = product.productId || product.ProductId;
    if (productId) {
      this.productQuantities[productId] = (this.productQuantities[productId] || 1) + 1;
    }
  }

  decreaseQuantity(product: Product, event: Event) {
    event.stopPropagation();
    const productId = product.productId || product.ProductId;
    if (productId) {
      const current = this.productQuantities[productId] || 1;
      if (current > 1) {
        this.productQuantities[productId] = current - 1;
      }
    }
  }

  getQuantity(product: Product): number {
    const productId = product.productId || product.ProductId;
    return productId ? (this.productQuantities[productId] || 1) : 1;
  }

  closeModal() {
    this.selectedProduct = null;
  }

  addToCartFromModal() {
    if (this.selectedProduct) {
      this.cartService.addToCart(this.selectedProduct);
      alert('Product added to cart!');
      this.closeModal();
    }
  }

  getImageUrl(imgUrl: string | null | undefined): string {
    if (!imgUrl) {
      return 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800';
    }
    if (imgUrl.startsWith('http')) {
      return imgUrl;
    }
    return `http://localhost:5034${imgUrl}`;
  }

  editProduct(product: Product, event: Event) {
    event.stopPropagation();
    this.editingProduct = { ...product };
  }

  closeEditModal() {
    this.editingProduct = null;
  }

  saveProduct() {
    if (!this.editingProduct) return;
    
    const productId = this.editingProduct.productId || this.editingProduct.ProductId;
    if (productId) {
      this.productService.updateProduct(productId, this.editingProduct).subscribe({
        next: () => {
          alert('Product updated successfully!');
          this.loadProducts();
          this.closeEditModal();
        },
        error: (error) => {
          console.error('Error updating product:', error);
          alert('Failed to update product');
        }
      });
    }
  }

  deleteProduct(product: Product, event: Event) {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this product?')) {
      const productId = product.productId || product.ProductId;
      if (productId) {
        this.productService.deleteProduct(productId).subscribe({
          next: () => {
            alert('Product deleted successfully!');
            this.loadProducts();
          },
          error: (error) => {
            console.error('Error deleting product:', error);
            alert('Failed to delete product');
          }
        });
      }
    }
  }
}
