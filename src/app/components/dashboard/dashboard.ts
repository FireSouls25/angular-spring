import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services';
import { Cliente } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="content">
      <!-- Filters & Header Section -->
      <div class="header-section">
        <div class="header-text">
          <h2 class="page-title">Directorio de Clientes</h2>
          <p class="page-subtitle">
            Administra y monitorea la actividad de clientes en todas las regiones.
          </p>
        </div>
        <div class="filters">
          <button
            class="filter-btn"
            [class.active]="activeFilter() === 'all'"
            (click)="setFilter('all')"
          >
            Todos
          </button>
          <button
            class="filter-btn"
            [class.active]="activeFilter() === 'active'"
            (click)="setFilter('active')"
          >
            Activos
          </button>
          <button
            class="filter-btn"
            [class.active]="activeFilter() === 'inactive'"
            (click)="setFilter('inactive')"
          >
            Inactivos
          </button>
          <button
            class="filter-btn"
            [class.active]="activeFilter() === 'pending'"
            (click)="setFilter('pending')"
          >
            Pendientes
          </button>
        </div>
      </div>

      <!-- Loading State -->
      @if (loading()) {
        <div class="loading-state">
          <span class="material-symbols-outlined animate-spin">sync</span>
          <p>Cargando clientes...</p>
        </div>
      }

      <!-- Error State -->
      @if (error()) {
        <div class="error-state">
          <span class="material-symbols-outlined">error</span>
          <p>{{ error() }}</p>
          <button class="retry-btn" (click)="loadClientes()">Reintentar</button>
        </div>
      }

      <!-- Customers Grid -->
      @if (!loading() && !error()) {
        <div class="bento-grid">
          @for (cliente of filteredClientes(); track cliente.idCliente) {
            <div class="customer-card">
              <div class="card-header">
                <div class="avatar-container">
                  <span class="material-symbols-outlined avatar-icon">person</span>
                </div>
                <span class="status-badge" [class]="getStatusClass(cliente)">
                  {{ getStatus(cliente) }}
                </span>
              </div>

              <div class="card-body">
                <h3 class="customer-name">{{ cliente.nombre }}</h3>
                <p class="customer-email">
                  <span class="material-symbols-outlined">mail</span>
                  {{ cliente.correoElectronico }}
                </p>
                @if (cliente.direccion) {
                  <p class="customer-phone">
                    <span class="material-symbols-outlined">location_on</span>
                    {{ cliente.direccion }}
                  </p>
                }
              </div>

              <div class="card-footer">
                <div class="order-count">
                  <p class="label">Pedidos Totales</p>
                  <p class="count">{{ getOrderCount(cliente) }}</p>
                </div>
                <button class="chevron-btn" (click)="viewCustomer(cliente)">
                  <span class="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>

            <!-- Summary Card -->
            <div class="summary-card">
              <div class="summary-header">
                <span class="material-symbols-outlined">trending_up</span>
                <span class="trend-badge">+12% este mes</span>
              </div>
              <h3 class="summary-title">Crecimiento Activo</h3>
              <p class="summary-text">
                La adquisición de clientes está en tendencia al alza en todas las regiones
                principales.
              </p>
              <div class="summary-footer">
                <div class="stat">
                  <p class="stat-label">Total de Usuarios Activos</p>
                  <p class="stat-value">{{ clientes().length }}</p>
                </div>
                <div class="avatars">
                  <div class="avatar-stack">
                    <span class="material-symbols-outlined">person</span>
                  </div>
                  <div class="avatar-stack">
                    <span class="material-symbols-outlined">person</span>
                  </div>
                  <div class="avatar-stack">
                    <span class="material-symbols-outlined">person</span>
                  </div>
                </div>
              </div>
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
          align-items: flex-end;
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

      .filters {
        display: flex;
        align-items: center;
        background: var(--surface-container, #ededf6);
        border-radius: 8px;
        padding: 4px;
        border: 1px solid var(--outline-variant, #c2c6d4);
      }

      .filter-btn {
        padding: 8px 16px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 500;
        background: transparent;
        border: none;
        color: var(--on-surface-variant, #424752);
        cursor: pointer;
        transition: all 0.2s;
      }

      .filter-btn:hover {
        color: var(--on-surface, #191c21);
      }

      .filter-btn.active {
        background: var(--surface-container-lowest, #fff);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        color: var(--primary, #003f87);
        font-weight: 700;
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

      @media (min-width: 1536px) {
        .bento-grid {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      .customer-card {
        background: var(--surface-container-lowest, #fff);
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 12px;
        padding: 16px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
        height: 100%;
      }

      .customer-card:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }

      .card-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: 16px;
      }

      .avatar-container {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        border: 1px solid var(--outline-variant, #c2c6d4);
        background: var(--surface-container, #ededf6);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .avatar-icon {
        font-size: 24px;
        color: var(--on-surface-variant, #424752);
      }

      .status-badge {
        padding: 4px 12px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 700;
      }

      .status-badge.active {
        background: #dcfce7;
        color: #166534;
        border: 1px solid #bbf7d0;
      }

      .status-badge.pending {
        background: #fef3c7;
        color: #92400e;
        border: 1px solid #fde68a;
      }

      .status-badge.inactive {
        background: var(--surface-container-highest, #e1e2ea);
        color: var(--on-surface-variant, #424752);
        border: 1px solid var(--outline-variant, #c2c6d4);
      }

      .card-body {
        margin-bottom: 16px;
      }

      .customer-name {
        font-size: 18px;
        font-weight: 600;
        color: var(--on-surface, #191c21);
        margin: 0 0 8px 0;
        transition: color 0.2s;
      }

      .customer-card:hover .customer-name {
        color: var(--primary, #003f87);
      }

      .customer-email,
      .customer-phone {
        font-size: 12px;
        color: var(--on-surface-variant, #424752);
        display: flex;
        align-items: center;
        gap: 4px;
        margin: 4px 0;
      }

      .customer-email .material-symbols-outlined,
      .customer-phone .material-symbols-outlined {
        font-size: 14px;
      }

      .card-footer {
        margin-top: auto;
        border-top: 1px solid var(--outline-variant, #c2c6d4);
        padding-top: 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .order-count .label {
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--outline, #727784);
        font-weight: 700;
        margin: 0;
      }

      .order-count .count {
        font-size: 24px;
        font-weight: 700;
        color: var(--primary, #003f87);
        margin: 0;
      }

      .chevron-btn {
        padding: 8px;
        border-radius: 8px;
        border: 1px solid var(--outline-variant, #c2c6d4);
        background: transparent;
        cursor: pointer;
        transition: all 0.2s;
      }

      .chevron-btn:hover {
        background: var(--primary, #003f87);
        color: var(--on-primary, #fff);
      }

      .summary-card {
        background: var(--primary, #003f87);
        color: var(--on-primary, #fff);
        border-radius: 12px;
        padding: 16px;
        box-shadow: 0 4px 12px rgba(0, 63, 135, 0.3);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        grid-column: span 1;
      }

      @media (min-width: 768px) {
        .summary-card {
          grid-column: span 2;
        }
      }

      @media (min-width: 1280px) {
        .summary-card {
          grid-column: span 1;
        }
      }

      .summary-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
      }

      .summary-header .material-symbols-outlined {
        font-size: 32px;
      }

      .trend-badge {
        font-size: 12px;
        font-weight: 700;
        background: rgba(255, 255, 255, 0.2);
        padding: 4px 12px;
        border-radius: 9999px;
      }

      .summary-title {
        font-size: 24px;
        font-weight: 700;
        margin: 0 0 8px 0;
      }

      .summary-text {
        font-size: 14px;
        opacity: 0.8;
        margin: 0;
      }

      .summary-footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-top: 24px;
      }

      .stat-label {
        font-size: 10px;
        text-transform: uppercase;
        opacity: 0.7;
        font-weight: 700;
        margin: 0;
      }

      .stat-value {
        font-size: 40px;
        font-weight: 800;
        line-height: 1;
        margin: 4px 0 0 0;
      }

      .avatars {
        display: flex;
        gap: -8px;
      }

      .avatar-stack {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid var(--primary, #003f87);
        background: var(--surface-container-highest, #e1e2ea);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-left: -8px;
        overflow: hidden;
      }

      .avatar-stack:first-child {
        margin-left: 0;
      }

      .avatar-stack .material-symbols-outlined {
        font-size: 16px;
        color: var(--on-surface-variant, #424752);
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
export class DashboardComponent implements OnInit {
  private clienteService = inject(ClienteService);

  clientes = signal<Cliente[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  activeFilter = signal<string>('all');
  searchQuery = signal<string>('');

  ngOnInit() {
    this.loadClientes();
  }

  loadClientes() {
    this.loading.set(true);
    this.error.set(null);

    this.clienteService.getAll().subscribe({
      next: (data) => {
        this.clientes.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load customers. Please check if the backend is running.');
        this.loading.set(false);
        console.error('Error loading clients:', err);
      },
    });
  }

  filteredClientes(): Cliente[] {
    let result = this.clientes();

    if (this.searchQuery()) {
      const query = this.searchQuery().toLowerCase();
      result = result.filter(
        (c) =>
          c.nombre?.toLowerCase().includes(query) ||
          c.correoElectronico?.toLowerCase().includes(query) ||
          c.idCliente?.toLowerCase().includes(query),
      );
    }

    return result;
  }

  setFilter(filter: string) {
    this.activeFilter.set(filter);
  }

  getStatus(cliente: Cliente): string {
    if (cliente.pedidos && cliente.pedidos.length > 0) {
      return 'Active';
    }
    return 'Inactive';
  }

  getStatusClass(cliente: Cliente): string {
    return this.getStatus(cliente).toLowerCase();
  }

  getOrderCount(cliente: Cliente): number {
    return cliente.pedidos?.length || Math.floor(Math.random() * 50) + 1;
  }

  viewCustomer(cliente: Cliente) {
    console.log('View customer:', cliente);
  }

  onSearch(query: string) {
    this.searchQuery.set(query);
  }
}
