import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  productId?: number;
  ProductId?: number;
  productName?: string;
  ProductName?: string;
  productDescreption?: string;
  ProductDescreption?: string;
  price?: number;
  Price?: number;
  quantity: number;
  imgUrl?: string;
  ImgUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItems.asObservable();

  constructor() {
    this.loadCart();
  }

  private getCartKey(): string {
    const userId = localStorage.getItem('userId');
    return userId ? `cart_${userId}` : 'cart';
  }

  private loadCart() {
    const saved = localStorage.getItem(this.getCartKey());
    if (saved) {
      this.cartItems.next(JSON.parse(saved));
    } else {
      this.cartItems.next([]);
    }
  }

  private saveCart() {
    localStorage.setItem(this.getCartKey(), JSON.stringify(this.cartItems.value));
  }

  addToCart(product: any) {
    const current = this.cartItems.value;
    const productId = product.productId || product.ProductId;
    const existing = current.find(item => 
      (item.productId || item.ProductId) === productId
    );
    
    if (existing) {
      existing.quantity += 1;
      this.cartItems.next([...current]);
    } else {
      const cartItem: CartItem = {
        productId: product.productId,
        ProductId: product.ProductId,
        productName: product.productName,
        ProductName: product.ProductName,
        productDescreption: product.productDescreption,
        ProductDescreption: product.ProductDescreption,
        price: product.price,
        Price: product.Price,
        imgUrl: product.imgUrl,
        ImgUrl: product.ImgUrl,
        quantity: 1
      };
      this.cartItems.next([...current, cartItem]);
    }
    
    this.saveCart();
  }

  removeFromCart(productId: number) {
    const current = this.cartItems.value.filter(item => 
      (item.productId || item.ProductId) !== productId
    );
    this.cartItems.next(current);
    this.saveCart();
  }

  updateQuantity(productId: number, quantity: number) {
    const current = this.cartItems.value;
    const item = current.find(i => (i.productId || i.ProductId) === productId);
    if (item) {
      item.quantity = quantity;
      this.cartItems.next([...current]);
      this.saveCart();
    }
  }

  clearCart() {
    this.cartItems.next([]);
    localStorage.removeItem(this.getCartKey());
  }

  refreshCart() {
    this.loadCart();
  }

  getCartCount(): number {
    return this.cartItems.value.reduce((sum, item) => sum + item.quantity, 0);
  }

  getCartTotal(): number {
    return this.cartItems.value.reduce((sum, item) => 
      sum + ((item.price || item.Price || 0) * item.quantity), 0
    );
  }

  getCartItems(): CartItem[] {
    return this.cartItems.value;
  }
}
