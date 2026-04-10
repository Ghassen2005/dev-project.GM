// bootstrap-config.js - Personnalisation Bootstrap (optionnel)

// Configuration des thèmes Bootstrap personnalisés
const bootstrapConfig = {
    primary: '#0056b3',
    secondary: '#ff9f1c',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8',
    borderRadius: '0.5rem',
    borderRadiusLg: '1rem',
    borderRadiusSm: '0.25rem',
    spacing: '1rem'
};

// Appliquer la configuration via variables CSS
document.documentElement.style.setProperty('--bs-primary', bootstrapConfig.primary);
document.documentElement.style.setProperty('--bs-secondary', bootstrapConfig.secondary);
document.documentElement.style.setProperty('--bs-success', bootstrapConfig.success);

console.log('🚍 Bootstrap personnalisé chargé pour BusTunisia');