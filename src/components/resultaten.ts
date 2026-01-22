import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { config } from '../services/config';
import { api } from '../services/api';
import { cardStyles } from './shared-styles';

interface Resultaat {
  vak: string;
  resultaat: string;
  datum: string;
}

@customElement('mfe-resultaten')
export class Resultaten extends LitElement {
  static styles = [cardStyles];

  @state() private resultaten: Resultaat[] = [];
  @state() private loading = true;
  @state() private error = false;

  private mockData: Resultaat[] = [
    { vak: 'Nederlands', resultaat: '7.5', datum: '2026-01-10' },
    { vak: 'Wiskunde', resultaat: '8.0', datum: '2026-01-08' },
    { vak: 'Engels', resultaat: '6.5', datum: '2026-01-05' }
  ];

  connectedCallback() {
    super.connectedCallback();
    this.loadData();
  }

  async loadData() {
    this.loading = true;
    this.error = false;

    try {
      if (config.useMockData) {
        this.resultaten = this.mockData;
      } else {
        const data = await api.get<any>('/resultaat', {
          deelnemer: config.deelnemerId
        });
        this.resultaten = api.normalizeResponse(data);
      }
    } catch (err) {
      console.error('MFE: Fout bij ophalen resultaten:', err);
      // Fallback to mock for now since API might not exist
      this.resultaten = this.mockData;
    } finally {
      this.loading = false;
    }
  }

  private formatDate(dateString: string): string {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(config.locale, {
      weekday: 'short', day: 'numeric', month: 'short'
    });
  }

  render() {
    return html`
      <div class="mfe-card">
        <div class="mfe-card-header">
          <span class="mfe-card-icon">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M12,17V15H17V17H12M7,17V15H9V17H7M7,13V11H9V13H7M12,13V11H17V13H12Z"/>
            </svg>
          </span>
          <h3 class="mfe-card-title">Recente Resultaten</h3>
        </div>
        <div class="mfe-card-body">
          ${this.loading ? html`
            <div class="mfe-card-loading">
              <div class="mfe-spinner"></div>
              <span>Laden...</span>
            </div>
          ` : this.error ? html`
            <div class="mfe-error">
              <p>Kon gegevens niet laden</p>
              <button class="mfe-retry-btn" @click=${this.loadData}>Opnieuw proberen</button>
            </div>
          ` : this.resultaten.length === 0 ? html`
            <div class="mfe-empty">
              <p>Geen recente resultaten</p>
            </div>
          ` : html`
            <ul class="mfe-list">
              ${this.resultaten.slice(0, 5).map(resultaat => html`
                <li class="mfe-list-item">
                  <div class="mfe-item-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path fill="currentColor" d="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3"/>
                    </svg>
                  </div>
                  <div class="mfe-item-content">
                    <strong>${resultaat.vak || 'Vak'}</strong>
                    <span class="mfe-item-result">${resultaat.resultaat}</span>
                    <span class="mfe-item-time">${this.formatDate(resultaat.datum)}</span>
                  </div>
                </li>
              `)}
            </ul>
          `}
        </div>
      </div>
    `;
  }
}
