import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services';
import { Producto } from '../../models';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="content">
      <!-- Header Section -->
      <div class="header-section">
        <div class="header-text">
          <h2 class="page-title">Gestión de Productos</h2>
          <p class="page-subtitle">Administra el inventario y niveles de stock de productos.</p>
        </div>
        <button class="new-btn" (click)="showModal = true">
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
            <div class="inventory-card">
              <div class="card-header">
                <span class="material-symbols-outlined category-icon">inventory_2</span>
                <span class="availability" [class.available]="(producto.cantidad ?? 0) > 0">
                  {{ (producto.cantidad ?? 0) > 0 ? 'Disponible' : 'Sin Stock' }}
                </span>
              </div>

              <div class="card-body">
                <h3 class="item-name">{{ producto.idProducto }}</h3>
                <p class="item-category">{{ producto.resena || 'Sin descripción' }}</p>
              </div>

              <div class="card-footer">
                <div class="stock-info">
                  <p class="label">Stock</p>
                  <p class="count">{{ producto.cantidad }}</p>
                </div>
                <button class="edit-btn" (click)="deleteProducto(producto.idProducto)">
                  <span class="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          }

          @if (productos().length === 0) {
            <div class="empty-state">
              <span class="material-symbols-outlined">inventory</span>
              <p>No se encontraron productos</p>
            </div>
          }
        </div>
      }

      <!-- Add Product Modal -->
      @if (showModal) {
        <div class="modal-overlay" (click)="showModal = false">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>Agregar Nuevo Producto</h3>
              <button class="close-btn" (click)="showModal = false">
                <span class="material-symbols-outlined">close</span>
              </button>
            </div>

            <form (ngSubmit)="addProducto()">
              <div class="form-group">
                <label>ID del Producto</label>
                <input
                  type="text"
                  [(ngModel)]="newProducto.idProducto"
                  name="idProducto"
                  placeholder="Ingrese el ID del producto"
                  required
                />
              </div>

              <div class="form-group">
                <label>Cantidad</label>
                <input
                  type="number"
                  [(ngModel)]="newProducto.cantidad"
                  name="cantidad"
                  placeholder="Ingrese la cantidad"
                  required
                />
              </div>

              <div class="form-group">
                <label>Descripción</label>
                <textarea
                  [(ngModel)]="newProducto.resena"
                  name="resena"
                  placeholder="Ingrese una descripción (opcional)"
                  rows="3"
                ></textarea>
              </div>

              @if (formError) {
                <div class="form-error">{{ formError }}</div>
              }

              <div class="modal-actions">
                <button type="button" class="cancel-btn" (click)="showModal = false">
                  Cancelar
                </button>
                <button type="submit" class="submit-btn" [disabled]="saving">
                  {{ saving ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </form>
          </div>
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
      .inventory-card {
        background: var(--surface-container-lowest, #fff);
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 12px;
        padding: 16px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      }
      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
      }
      .category-icon {
        font-size: 32px;
        color: var(--primary, #003f87);
      }
      .availability {
        padding: 4px 12px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 700;
        background: #fee2e2;
        color: #991b1b;
      }
      .availability.available {
        background: #dcfce7;
        color: #166534;
      }
      .card-body {
        margin-bottom: 16px;
      }
      .item-name {
        font-size: 18px;
        font-weight: 600;
        color: var(--on-surface, #191c21);
        margin: 0 0 4px 0;
      }
      .item-category {
        font-size: 12px;
        color: var(--on-surface-variant, #424752);
        margin: 0;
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
      }
      .edit-btn:hover {
        background: var(--error, #ba1a1a);
        color: #fff;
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

      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }
      .modal-content {
        background: #fff;
        border-radius: 16px;
        padding: 24px;
        width: 100%;
        max-width: 450px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      }
      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
      }
      .modal-header h3 {
        font-size: 20px;
        font-weight: 600;
        color: var(--on-surface, #191c21);
        margin: 0;
      }
      .close-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: var(--on-surface-variant, #424752);
      }
      .form-group {
        margin-bottom: 16px;
      }
      .form-group label {
        display: block;
        font-size: 14px;
        font-weight: 500;
        color: var(--on-surface, #191c21);
        margin-bottom: 8px;
      }
      .form-group input,
      .form-group textarea {
        width: 100%;
        padding: 12px;
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 8px;
        font-size: 14px;
        box-sizing: border-box;
      }
      .form-group input:focus,
      .form-group textarea:focus {
        outline: none;
        border-color: var(--primary, #003f87);
      }
      .form-error {
        background: #fee2e2;
        color: #991b1b;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 16px;
        font-size: 14px;
      }
      .modal-actions {
        display: flex;
        gap: 12px;
        justify-content: flex-end;
        margin-top: 24px;
      }
      .cancel-btn {
        padding: 12px 24px;
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 8px;
        background: #fff;
        cursor: pointer;
        font-size: 14px;
      }
      .submit-btn {
        padding: 12px 24px;
        background: var(--primary, #003f87);
        color: #fff;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
      }
      .submit-btn:disabled {
        opacity: 0.6;
      }
    `,
  ],
})
export class ProductosComponent implements OnInit {
  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  showModal = false;
  saving = false;
  formError = '';

  newProducto: Partial<Producto> = { cantidad: 0 };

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
        this.error.set('Error al cargar productos. Verifique que el backend esté corriendo.');
        this.loading.set(false);
      },
    });
  }

  addProducto() {
    if (!this.newProducto.idProducto || !this.newProducto.cantidad) {
      this.formError = 'Por favor complete todos los campos requeridos';
      return;
    }

    this.saving = true;
    this.formError = '';

    this.productoService.create(this.newProducto as Producto).subscribe({
      next: () => {
        this.saving = false;
        this.showModal = false;
        this.newProducto = { cantidad: 0 };
        this.loadProductos();
      },
      error: (err) => {
        this.saving = false;
        this.formError = 'Error al crear el producto';
      },
    });
  }

  deleteProducto(id: string) {
    if (confirm('¿Está seguro de eliminar este producto?')) {
      this.productoService.delete(id).subscribe({
        next: () => this.loadProductos(),
        error: () => alert('Error al eliminar el producto'),
      });
    }
  }
}
