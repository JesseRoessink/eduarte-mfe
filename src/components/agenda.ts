import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { config } from '../services/config';
import { api } from '../services/api';
import { cardStyles } from './shared-styles';

interface Afspraak {
  titel: string;
  locatie?: string;
  beginDatumTijd: string;
}

@customElement('mfe-agenda')
export class Agenda extends LitElement {
  static styles = [cardStyles];

  @state() private afspraken: Afspraak[] = [];
  @state() private loading = true;
  @state() private error = false;

  private mockData: Afspraak[] = [
    { titel: 'Nederlands', locatie: 'B.01', beginDatumTijd: '2026-01-19T09:00:00' },
    { titel: 'Wiskunde', locatie: 'A.12', beginDatumTijd: '2026-01-19T11:00:00' },
    { titel: 'Engels', locatie: 'C.05', beginDatumTijd: '2026-01-20T13:30:00' },
    { titel: 'Geschiedenis', locatie: 'D.02', beginDatumTijd: '2026-01-21T09:00:00' },
    { titel: 'Biologie', locatie: 'E.03', beginDatumTijd: '2026-01-22T10:00:00' }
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
        this.afspraken = this.mockData;
      } else {
        const { start, end } = this.getWeekBounds();
        const data = await api.get<any>('/afspraak', {
          deelnemer: config.deelnemerId,
          beginDatumTijdAfter: start,
          beginDatumTijdBefore: end,
          sort: 'asc-beginDatumTijd',
          categories: ['INDIVIDUEEL', 'BPV', 'PRIVE', 'ROOSTER']
        });
        this.afspraken = api.normalizeResponse(data);
      }
    } catch (err) {
      console.error('MFE: Fout bij ophalen afspraken:', err);
      this.error = true;
    } finally {
      this.loading = false;
    }
  }

  private getWeekBounds(): { start: string; end: string } {
    const now = new Date();
    const day = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return { start: monday.toISOString(), end: sunday.toISOString() };
  }

  private formatDateTime(dateString: string): string {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(config.locale, {
      weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    });
  }

  render() {
    return html`
      <div class="mfe-card">
        <div class="mfe-card-header">
          <span class="mfe-card-icon">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M19,4H18V2H16V4H8V2H6V4H5A2,2 0 0,0 3,6V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V6A2,2 0 0,0 19,4M19,20H5V10H19V20M19,8H5V6H19V8Z"/>
            </svg>
          </span>
          <h3 class="mfe-card-title">Afspraken deze week</h3>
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
          ` : this.afspraken.length === 0 ? html`
            <div class="mfe-empty">
              <p>Geen afspraken deze week</p>
            </div>
          ` : html`
            <ul class="mfe-list">
              ${this.afspraken.slice(0, 10).map(afspraak => html`
                <li class="mfe-list-item">
                  <div class="mfe-item-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path fill="currentColor" d="M19,4H18V2H16V4H8V2H6V4H5A2,2 0 0,0 3,6V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V6A2,2 0 0,0 19,4M19,20H5V10H19V20M19,8H5V6H19V8Z"/>
                    </svg>
                  </div>
                  <div class="mfe-item-content">
                    <strong>${afspraak.titel || 'Afspraak'}</strong>
                    <span class="mfe-item-time">${this.formatDateTime(afspraak.beginDatumTijd)}</span>
                    ${afspraak.locatie ? html`<span class="mfe-item-location">${afspraak.locatie}</span>` : ''}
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
