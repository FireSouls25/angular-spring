import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../../services';
import { Pedido } from '../../models';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="content">
      <!-- Header Section -->
      <div class="header-section">
        <div class="header-text">
          <h2 class="page-title">Gestión de Pedidos</h2>
          <p class="page-subtitle">Rastrea y administra todos los pedidos de clientes.</p>
        </div>
        <button class="new-btn" routerLink="/pedidos/nuevo">
          <span class="material-symbols-outlined">add</span>
          <span>Nuevo Pedido</span>
        </button>
      </div>

      <!-- Loading State -->
      @if (loading()) {
        <div class="loading-state">
          <span class="material-symbols-outlined animate-spin">sync</span>
          <p>Cargando pedidos...</p>
        </div>
      }

      <!-- Error State -->
      @if (error()) {
        <div class="error-state">
          <span class="material-symbols-outlined">error</span>
          <p>{{ error() }}</p>
          <button class="retry-btn" (click)="loadPedidos()">Reintentar</button>
        </div>
      }

      <!-- Orders Table -->
      @if (!loading() && !error()) {
        <div class="table-container">
          <table class="orders-table">
            <thead>
              <tr>
                <th>ID Pedido</th>
                <th>Cliente</th>
                <th>Categoría</th>
                <th>Dirección de Entrega</th>
                <th>Precio</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (pedido of pedidos(); track pedido.idPedido) {
                <tr>
                  <td class="order-id">{{ pedido.idPedido }}</td>
                  <td>{{ pedido.cliente?.nombre || 'N/A' }}</td>
                  <td>
                    <span class="category-badge">{{ pedido.categoria }}</span>
                  </td>
                  <td>{{ pedido.lugarEntrega }}</td>
                  <td class="price">\${{ pedido.precio.toFixed(2) || '0.00' }}</td>
                  <td>
                    <span class="status-badge" [class]="getStatusClass(pedido)">
                      {{ pedido.estado?.nombre || 'Pendiente' }}
                    </span>
                  </td>
                  <td>
                    <div class="actions">
                      <button class="action-btn" title="Ver" (click)="viewPedido(pedido)">
                        <span class="material-symbols-outlined">visibility</span>
                      </button>
                      <button
                        class="action-btn delete"
                        title="Eliminar"
                        (click)="deletePedido(pedido)"
                      >
                        <span class="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>

          @if (pedidos().length === 0) {
            <div class="empty-state">
              <span class="material-symbols-outlined">receipt_long</span>
              <p>No se encontraron pedidos</p>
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

      .table-container {
        background: var(--surface-container-lowest, #fff);
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 12px;
        overflow: hidden;
      }

      .orders-table {
        width: 100%;
        border-collapse: collapse;
      }

      .orders-table thead {
        background: var(--surface-container, #ededf6);
      }

      .orders-table th {
        padding: 16px;
        text-align: left;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--on-surface-variant, #424752);
      }

      .orders-table td {
        padding: 16px;
        border-top: 1px solid var(--outline-variant, #c2c6d4);
        font-size: 14px;
        color: var(--on-surface, #191c21);
      }

      .order-id {
        font-weight: 600;
        color: var(--primary, #003f87);
      }

      .price {
        font-weight: 600;
      }

      .category-badge {
        padding: 4px 8px;
        border-radius: 4px;
        background: var(--surface-container, #ededf6);
        font-size: 12px;
        font-weight: 500;
      }

      .status-badge {
        padding: 4px 12px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 700;
      }

      .status-badge.completed {
        background: #dcfce7;
        color: #166534;
      }

      .status-badge.pending {
        background: #fef3c7;
        color: #92400e;
      }

      .status-badge.cancelled {
        background: #fee2e2;
        color: #991b1b;
      }

      .actions {
        display: flex;
        gap: 8px;
      }

      .action-btn {
        padding: 6px;
        border-radius: 6px;
        border: 1px solid var(--outline-variant, #c2c6d4);
        background: transparent;
        cursor: pointer;
        transition: all 0.2s;
      }

      .action-btn:hover {
        background: var(--surface-container, #ededf6);
      }

      .action-btn.delete:hover {
        background: #fee2e2;
        color: #991b1b;
        border-color: #fecaca;
      }

      .action-btn .material-symbols-outlined {
        font-size: 18px;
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
export class PedidosComponent implements OnInit {
  private pedidoService = inject(PedidoService);

  pedidos = signal<Pedido[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadPedidos();
  }

  loadPedidos() {
    this.loading.set(true);
    this.error.set(null);

    this.pedidoService.getAll().subscribe({
      next: (data) => {
        this.pedidos.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load orders. Please check if the backend is running.');
        this.loading.set(false);
        console.error('Error loading orders:', err);
      },
    });
  }

  getStatusClass(pedido: Pedido): string {
    const status = pedido.estado?.nombre?.toLowerCase() || 'pending';
    return status;
  }

  viewPedido(pedido: Pedido) {
    console.log('View order:', pedido);
  }

  deletePedido(pedido: Pedido) {
    if (confirm('Are you sure you want to delete this order?')) {
      this.pedidoService.delete(pedido.idPedido).subscribe({
        next: () => {
          this.loadPedidos();
        },
        error: (err) => {
          console.error('Error deleting order:', err);
        },
      });
    }
  }
}
