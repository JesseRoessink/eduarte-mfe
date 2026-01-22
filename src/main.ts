import './styles.css';
import './components/dashboard';

// Prevent double initialization
if (!(window as any).__MFE_INITIALIZED__) {
  (window as any).__MFE_INITIALIZED__ = true;

  console.log('MFE: Lit Elements registered');

  // Auto-mount in the Wicket mount point
  const mountPoint = document.getElementById('dashboard-mfe-root');
  if (mountPoint) {
    mountPoint.innerHTML = '';
    const dashboard = document.createElement('eduarte-dashboard');
    mountPoint.appendChild(dashboard);
    console.log('MFE: Mounted in dashboard-mfe-root');
  }
}
