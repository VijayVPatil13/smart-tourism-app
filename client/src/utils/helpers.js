// Toast notification system
let toastContainer = null;

export function showToast(message, type = 'info') {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

export function truncateHash(hash) {
  if (!hash) return '';
  return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
}

export function getStatusColor(status) {
  const map = { Pending: 'pending', Approved: 'approved', Rejected: 'rejected', Good: 'good', Excellent: 'excellent', Moderate: 'moderate', Poor: 'poor' };
  return map[status] || 'pending';
}

export function getRatingStars(rating) {
  return '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
}

export const PLACE_IMAGES = {
  Beach: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
  Mountain: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
  Heritage: 'https://images.unsplash.com/photo-1585468274952-66591eb14165?w=600&q=80',
  Wildlife: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80',
  Adventure: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80',
  Cultural: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80',
  Religious: 'https://images.unsplash.com/photo-1609947017136-9daf32a5b9e2?w=600&q=80',
};
