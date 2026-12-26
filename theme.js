try { const s = JSON.parse(localStorage.getItem('decamirari.v1') || '{}'); if (s.theme) document.documentElement.dataset.theme = s.theme; } catch {}
