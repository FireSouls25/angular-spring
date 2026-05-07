import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <div class="logo-section">
        <div class="logo-icon">
          <span class="material-symbols-outlined">local_shipping</span>
        </div>
        <div>
          <h1 class="logo-title">Logistics Pro</h1>
          <p class="logo-subtitle">Admin Console</p>
        </div>
      </div>

      <nav class="nav-menu">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <span class="material-symbols-outlined">dashboard</span>
          <span class="nav-label">Dashboard</span>
        </a>
        <a routerLink="/pedidos" routerLinkActive="active" class="nav-item">
          <span class="material-symbols-outlined">shopping_cart</span>
          <span class="nav-label">Orders</span>
        </a>
        <a routerLink="/clientes" routerLinkActive="active" class="nav-item">
          <span class="material-symbols-outlined" [class.filled]="isActive('/clientes')"
            >group</span
          >
          <span class="nav-label">Customers</span>
        </a>
        <a routerLink="/productos" routerLinkActive="active" class="nav-item">
          <span class="material-symbols-outlined">inventory_2</span>
          <span class="nav-label">Inventory</span>
        </a>
        <a routerLink="/inventario" routerLinkActive="active" class="nav-item">
          <span class="material-symbols-outlined">inventory</span>
          <span class="nav-label">Products</span>
        </a>
      </nav>

      <div class="bottom-section">
        <button class="new-order-btn" routerLink="/pedidos/nuevo">
          <span class="material-symbols-outlined">add</span>
          <span>New Order</span>
        </button>

        <a routerLink="/settings" class="nav-item">
          <span class="material-symbols-outlined">settings</span>
          <span class="nav-label">Settings</span>
        </a>
        <a routerLink="/support" class="nav-item">
          <span class="material-symbols-outlined">help</span>
          <span class="nav-label">Support</span>
        </a>
      </div>
    </aside>
  `,
  styles: [
    `
      .sidebar {
        position: fixed;
        left: 0;
        top: 0;
        height: 100vh;
        width: 256px;
        background: var(--surface-container-lowest, #fff);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;
        padding: 16px 8px;
        z-index: 50;
        border-right: 1px solid var(--outline-variant, #c2c6d4);
      }

      .logo-section {
        margin-bottom: 32px;
        padding: 0 16px;
      }

      .logo-icon {
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: var(--primary-container, #d7e2ff);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--on-primary-container, #001a40);
      }

      .logo-title {
        font-size: 18px;
        font-weight: 600;
        color: var(--primary, #003f87);
        margin: 8px 0 0 0;
      }

      .logo-subtitle {
        font-size: 12px;
        color: var(--on-surface-variant, #424752);
        margin: 0;
      }

      .nav-menu {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
      }

      .nav-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 16px;
        border-radius: 8px;
        color: var(--on-surface-variant, #424752);
        text-decoration: none;
        transition: all 0.2s;
      }

      .nav-item:hover {
        background: var(--surface-container-highest, #e1e2ea);
      }

      .nav-item.active {
        background: var(--surface-container-highest, #e1e2ea);
        color: var(--primary, #003f87);
        font-weight: 700;
        border-right: 4px solid var(--primary, #003f87);
      }

      .material-symbols-outlined.filled {
        font-variation-settings: 'FILL' 1;
      }

      .nav-label {
        font-size: 12px;
        font-weight: 500;
      }

      .bottom-section {
        margin-top: auto;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding-top: 16px;
        border-top: 1px solid var(--outline-variant, #c2c6d4);
      }

      .new-order-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background: var(--primary, #003f87);
        color: var(--on-primary, #fff);
        padding: 8px 16px;
        border-radius: 8px;
        border: none;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        margin-bottom: 16px;
        transition: transform 0.1s;
      }

      .new-order-btn:active {
        transform: scale(0.95);
      }

      .new-order-btn .material-symbols-outlined {
        font-size: 20px;
      }
    `,
  ],
})
export class SidebarComponent {
  currentRoute = input('');

  isActive(route: string): boolean {
    return this.currentRoute() === route;
  }
}
