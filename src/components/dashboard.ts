import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { config } from '../services/config';
import { api } from '../services/api';

import './agenda';
import './berichten';
import './resultaten';

@customElement('eduarte-dashboard')
export class Dashboard extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
    .mfe-dashboard-grid {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem;
      max-width: 600px;
      margin: 0 auto;
    }
    .mfe-card-loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      gap: 0.75rem;
      color: #718096;
    }
    .mfe-spinner {
      width: 24px;
      height: 24px;
      border: 3px solid #e2e8f0;
      border-top-color: #4299e1;
      border-radius: 50%;
      animation: mfe-spin 0.8s linear infinite;
    }
    @keyframes mfe-spin {
      to { transform: rotate(360deg); }
    }
  `;

  @state() private initialized = false;

  async connectedCallback() {
    super.connectedCallback();

    // Read configuration
    config.init();

    // Load account to get deelnemerId
    await api.loadAccount();

    console.log('MFE: Dashboard initialized', {
      apiUrl: config.apiUrl,
      useMockData: config.useMockData,
      deelnemerId: config.deelnemerId
    });

    this.initialized = true;
  }

  render() {
    if (!this.initialized) {
      return html`
        <div class="mfe-card-loading">
          <div class="mfe-spinner"></div>
          <span>Dashboard laden...</span>
        </div>
      `;
    }

    return html`
      <div class="mfe-dashboard-grid">
        <mfe-agenda></mfe-agenda>
        <mfe-berichten></mfe-berichten>
        <mfe-resultaten></mfe-resultaten>
      </div>
    `;
  }
}
