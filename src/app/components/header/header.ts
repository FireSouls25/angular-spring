import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header">
      <div class="header-left">
        <span class="title">{{ title() }}</span>
        <div class="search-box">
          <span class="material-symbols-outlined search-icon">search</span>
          <input
            type="text"
            [placeholder]="searchPlaceholder()"
            (input)="onSearch($event)"
            class="search-input"
          />
        </div>
      </div>

      <div class="header-right">
        <button class="icon-btn">
          <span class="material-symbols-outlined">notifications</span>
          <span class="notification-dot"></span>
        </button>
        <button class="icon-btn">
          <span class="material-symbols-outlined">help_outline</span>
        </button>

        <div class="divider"></div>

        <div class="user-info">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA793qDWvjK6WU1O9wrGbwSyqaeRaab30nVUXLBAtI7pmwC3MfuuWQOmGd3AsbiQEr7W3QtrkESlJz38UaeTpy6PyPHTaiNTDsb1F4V4_jG6URGduhtiKlpIJ9DLMiiZLpapJ_zpdY6AC-MLCZd8Rqf7KW_mDQswTc7oSD19pCZR90XFwablMFquGrsZa6HfyHkvm1AZiE9uDTXFJG7kxm_w75XFKN8S9gwyWG0qcPdkvz5ITktCX2KEGWzjtHgOwbinDlplppeGrt5"
            alt="Admin Avatar"
            class="avatar"
          />
          <div class="user-details">
            <p class="user-name">Alex Rivera</p>
            <p class="user-role">System Admin</p>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [
    `
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 24px;
        width: 100%;
        height: 64px;
        background: var(--surface-container-lowest, #fff);
        border-bottom: 1px solid var(--outline-variant, #c2c6d4);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        z-index: 40;
      }

      .header-left {
        display: flex;
        align-items: center;
        gap: 24px;
        flex: 1;
      }

      .title {
        font-size: 24px;
        font-weight: 600;
        color: var(--primary, #003f87);
        white-space: nowrap;
      }

      .search-box {
        position: relative;
        max-width: 400px;
        width: 100%;
      }

      .search-icon {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--on-surface-variant, #424752);
        font-size: 20px;
      }

      .search-input {
        width: 100%;
        background: var(--surface-container, #ededf6);
        border: 1px solid var(--outline-variant, #c2c6d4);
        border-radius: 24px;
        padding: 8px 16px 8px 44px;
        font-size: 14px;
        transition: all 0.2s;
      }

      .search-input:focus {
        outline: none;
        border-color: var(--primary, #003f87);
        box-shadow: 0 0 0 2px rgba(0, 63, 135, 0.1);
      }

      .header-right {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .icon-btn {
        position: relative;
        padding: 8px;
        border-radius: 50%;
        background: transparent;
        border: none;
        cursor: pointer;
        color: var(--on-surface-variant, #424752);
        transition: background 0.2s;
      }

      .icon-btn:hover {
        background: var(--surface-container, #ededf6);
      }

      .notification-dot {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 8px;
        height: 8px;
        background: var(--error, #ba1a1a);
        border-radius: 50%;
      }

      .divider {
        height: 32px;
        width: 1px;
        background: var(--outline-variant, #c2c6d4);
        margin: 0 8px;
      }

      .user-info {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .user-info:hover {
        background: var(--surface-container, #ededf6);
      }

      .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid var(--outline-variant, #c2c6d4);
        object-fit: cover;
      }

      .user-details {
        text-align: left;
      }

      .user-name {
        font-size: 12px;
        font-weight: 700;
        color: var(--on-surface, #191c21);
        margin: 0;
        line-height: 1;
      }

      .user-role {
        font-size: 10px;
        color: var(--on-surface-variant, #424752);
        margin: 0;
      }
    `,
  ],
})
export class HeaderComponent {
  title = input<string>('OrderManager');
  searchPlaceholder = input<string>('Search customers, emails, or IDs...');
  search = output<string>();

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.search.emit(value);
  }
}
