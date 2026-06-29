export default function Footer() {
    return (
    <footer style={{ borderTop: '1px solid var(--color-border)', marginTop: 40 }}>
      <div className="nexa-page-shell py-12 grid grid-cols-1 md:grid-cols-5 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', color: '#fff', fontWeight: 900, fontSize: 22 }}>N</div>
            <div className="font-extrabold text-2xl" style={{ background: 'linear-gradient(90deg,var(--color-primary),var(--color-accent))', WebkitBackgroundClip: 'text', color: 'transparent' }}>Nexa</div>
          </div>
          <div className="text-sm text-muted">Search-first interactive STEM + business learning.</div>

          <div className="mt-4 flex gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🐦</div>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>💬</div>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔗</div>
          </div>
        </div>

        <div>
          <div className="font-semibold mb-2">Product</div>
          <div className="text-sm text-muted">Subjects<br/>Topics<br/>Contests</div>
        </div>

        <div>
          <div className="font-semibold mb-2">Resources</div>
          <div className="text-sm text-muted">Docs<br/>Blog<br/>Careers</div>
        </div>

        <div>
          <div className="font-semibold mb-2">Company</div>
          <div className="text-sm text-muted">About<br/>Careers<br/>Press</div>
        </div>

        <div>
          <div className="font-semibold mb-2">Stay in the loop</div>
          <div className="text-sm text-muted">Subscribe for visual updates</div>
          <div className="mt-4">
            <div className="flex gap-2">
              <input placeholder="Email" className="input-search" />
              <button className="px-4 py-2 rounded-md" style={{ background: 'var(--color-primary)', color: '#fff', fontWeight: 700 }}>Subscribe</button>
            </div>
            <div className="text-sm text-muted mt-2">We will only use this for design previews</div>
          </div>
        </div>
      </div>
    </footer>
  );
}





