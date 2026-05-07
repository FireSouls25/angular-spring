import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services';
import { Producto } from '../../models';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="content">
      <!-- Header Section -->
      <div class="header-section">
        <div class="header-text">
          <h2 class="page-title">Catálogo de Productos</h2>
          <p class="page-subtitle">Ver y administrar el catálogo de productos.</p>
        </div>
        <button class="new-btn">
          <span class="material-symbols-outlined">add</span>
          <span>Agregar Producto</span>
        </button>
      </div>

      <!-- Loading State -->
      @if (loading()) {
        <div class="loading-state">
          <span class="material-symbols-outlined animate-spin">sync</span>
          <p>Cargando productos...</p>
        </div>
      }

      <!-- Error State -->
      @if (error()) {
        <div class="error-state">
          <span class="material-symbols-outlined">error</span>
          <p>{{ error() }}</p>
          <button class="retry-btn" (click)="loadProductos()">Reintentar</button>
        </div>
      }

      <!-- Products Grid -->
      @if (!loading() && !error()) {
        <div class="bento-grid">
          @for (producto of productos(); track producto.idProducto) {
            <div class="product-card">
              <div class="card-header">
                <span class="material-symbols-outlined product-icon">shopping_bag</span>
                <span class="category-badge">{{ producto.categoria || 'General' }}</span>
              </div>

              <div class="card-body">
                <h3 class="product-name">{{ producto.nombre || producto.idProducto }}</h3>
                <p class="product-price">\${{ producto.precio?.toFixed(2) || '0.00' }}</p>
                @if (producto.resena) {
                  <p class="product-review">{{ producto.resena }}</p>
                }
              </div>

              <div class="card-footer">
                <div class="stock-info">
                  <p class="label">Cantidad</p>
                  <p class="count">{{ producto.cantidad || 0 }}</p>
                </div>
                <button class="edit-btn">
                  <span class="material-symbols-outlined">edit</span>
                </button>
              </div>
            </div>
          }

          @if (productos().length === 0) {
            <div class="empty-state">
              <span class="material-symbols-outlined">inventory_2</span>
              <p>No se encontraron productos</p>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .content {
        padding: 24px;
      }

      .header-section {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 32px;
      }

      @media (min-width: 768px) {
        .header-section {
          flex-direction: row;
          align-items: center;
        }
      }

      .page-title {
        font-size: 24px;
        font-weight: 600;
        color: var(--on-surface, #191c21);
        margin: 0;
      }

      .page-subtitle {
        font-size: 14px;
        color: var(--on-surface-variant, #424752);
        margin: 4px 0 0 0;
      }

      .new-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--primary, #003f87);
        color: var(--on-primary, #fff);
        padding: 12px 24px;
        border-radius: 8px;
        border: none;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: transform 0.1s;
      }

      .new-btn:active {
        transform: scale(0.95);
      }

      .bento-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 16px;
      }

      @media (min-width: 768px) {
        .bento-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1280px) {
        .bento-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .product-card {
        background: var(--surface-container-lowest, #fff);
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 12px;
        padding: 16px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        transition: all 0.2s;
      }

      .product-card:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
      }

      .product-icon {
        font-size: 32px;
        color: var(--tertiary, #722b00);
      }

      .category-badge {
        padding: 4px 12px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 500;
        background: var(--tertiary-fixed, #ffdbcc);
        color: var(--on-tertiary-fixed, #351000);
      }

      .card-body {
        margin-bottom: 16px;
      }

      .product-name {
        font-size: 18px;
        font-weight: 600;
        color: var(--on-surface, #191c21);
        margin: 0 0 4px 0;
      }

      .product-price {
        font-size: 20px;
        font-weight: 700;
        color: var(--primary, #003f87);
        margin: 0;
      }

      .product-review {
        font-size: 12px;
        color: var(--on-surface-variant, #424752);
        margin: 8px 0 0 0;
      }

      .card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-top: 1px solid var(--outline-variant, #c2c6d4);
        padding-top: 16px;
      }

      .stock-info .label {
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--outline, #727784);
        font-weight: 700;
        margin: 0;
      }

      .stock-info .count {
        font-size: 24px;
        font-weight: 700;
        color: var(--primary, #003f87);
        margin: 0;
      }

      .edit-btn {
        padding: 8px;
        border-radius: 8px;
        border: 1px solid var(--outline-variant, #c2c6d4);
        background: transparent;
        cursor: pointer;
        transition: all 0.2s;
      }

      .edit-btn:hover {
        background: var(--primary, #003f87);
        color: var(--on-primary, #fff);
      }

      .loading-state,
      .error-state,
      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 48px;
        background: var(--surface-container-low, #f2f3fc);
        border-radius: 12px;
        border: 2px dashed var(--outline-variant, #c2c6d4);
        grid-column: span 3;
      }

      .loading-state .material-symbols-outlined {
        font-size: 48px;
        color: var(--outline-variant, #c2c6d4);
      }

      .animate-spin {
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }

      .error-state .material-symbols-outlined {
        font-size: 48px;
        color: var(--error, #ba1a1a);
      }

      .empty-state .material-symbols-outlined {
        font-size: 48px;
        color: var(--outline-variant, #c2c6d4);
      }

      .retry-btn {
        margin-top: 16px;
        padding: 8px 24px;
        background: var(--primary, #003f87);
        color: var(--on-primary, #fff);
        border: none;
        border-radius: 8px;
        font-size: 14px;
        cursor: pointer;
      }
    `,
  ],
})
export class InventarioComponent implements OnInit {
  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadProductos();
  }

  loadProductos() {
    this.loading.set(true);
    this.error.set(null);

    this.productoService.getAll().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load products. Please check if the backend is running.');
        this.loading.set(false);
        console.error('Error loading products:', err);
      },
    });
  }
}
