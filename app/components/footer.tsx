"use client";

export function Footer() {
  return (
    <footer className="py-8 px-4" style={{ backgroundColor: 'var(--md-sys-color-surface-container-highest)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-6 md-typescale-body-medium">
            <a
              href="mailto:contact@geo.ai"
              className="hover:opacity-80 transition-opacity"
              style={{ color: 'var(--md-sys-color-primary)' }}
            >
              contact@geo.ai
            </a>
          </div>

          <div className="md-typescale-body-small pt-4" style={{
            borderTop: '1px solid var(--md-sys-color-outline-variant)',
            color: 'var(--md-sys-color-on-surface-variant)'
          }}>
            <p>© 2025 GEO.AI · 让您的品牌在AI时代更可见</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
