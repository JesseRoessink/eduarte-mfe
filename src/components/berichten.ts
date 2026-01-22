import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { config } from '../services/config';
import { api } from '../services/api';
import { cardStyles } from './shared-styles';

interface Bericht {
  titel: string;
  begindatum: string;
}

@customElement('mfe-berichten')
export class Berichten extends LitElement {
  static styles = [cardStyles];

  @state() private berichten: Bericht[] = [];
  @state() private loading = true;
  @state() private error = false;

  private mockData: Bericht[] = [
    { titel: 'Welkom bij de opleiding', begindatum: '2026-01-15' },
    { titel: 'Roosterwijziging week 4', begindatum: '2026-01-14' },
    { titel: 'Informatie over stage', begindatum: '2026-01-13' }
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
        this.berichten = this.mockData;
      } else {
        const today = new Date().toISOString().split('T')[0];
        const data = await api.get<any>('/bericht', {
          gekoppeldAanDeelnemer: config.deelnemerId,
          peildatum: today
        });
        this.berichten = api.normalizeResponse(data);
      }
    } catch (err) {
      console.error('MFE: Fout bij ophalen berichten:', err);
      this.error = true;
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
              <path fill="currentColor" d="M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4A2,2 0 0,0 20,2M20,16H5.17L4,17.17V4H20V16Z"/>
            </svg>
          </span>
          <h3 class="mfe-card-title">Berichten</h3>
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
          ` : this.berichten.length === 0 ? html`
            <div class="mfe-empty">
              <p>Geen berichten</p>
            </div>
          ` : html`
            <ul class="mfe-list">
              ${this.berichten.slice(0, 5).map(bericht => html`
                <li class="mfe-list-item">
                  <div class="mfe-item-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path fill="currentColor" d="M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4A2,2 0 0,0 20,2M20,16H5.17L4,17.17V4H20V16Z"/>
                    </svg>
                  </div>
                  <div class="mfe-item-content">
                    <strong>${bericht.titel || 'Bericht'}</strong>
                    <span class="mfe-item-time">${this.formatDate(bericht.begindatum)}</span>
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
