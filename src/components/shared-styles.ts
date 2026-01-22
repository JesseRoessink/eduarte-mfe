import { css } from 'lit';

export const cardStyles = css`
  :host {
    display: block;
  }

  .mfe-card {
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  .mfe-card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    background: #1e3a5f;
    color: white;
  }

  .mfe-card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mfe-card-title {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
  }

  .mfe-card-body {
    padding: 1rem;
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

  .mfe-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .mfe-list-item {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid #e2e8f0;
  }

  .mfe-list-item:last-child {
    border-bottom: none;
  }

  .mfe-item-icon {
    color: #4299e1;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .mfe-item-content {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
  }

  .mfe-item-content strong {
    color: #2d3748;
    font-weight: 500;
  }

  .mfe-item-time,
  .mfe-item-location {
    font-size: 0.875rem;
    color: #718096;
  }

  .mfe-item-result {
    display: inline-block;
    padding: 0.125rem 0.5rem;
    background: #4299e1;
    color: white;
    border-radius: 4px;
    font-weight: 600;
    font-size: 0.875rem;
    width: fit-content;
  }

  .mfe-empty {
    text-align: center;
    padding: 2rem;
    color: #718096;
  }

  .mfe-error {
    text-align: center;
    padding: 1.5rem;
    color: #f56565;
  }

  .mfe-retry-btn {
    margin-top: 0.5rem;
    padding: 0.5rem 1rem;
    background: #4299e1;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.875rem;
  }

  .mfe-retry-btn:hover {
    background: #2c5282;
  }
`;
