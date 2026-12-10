import { ImageResponse } from 'next/og';

export const alt = 'FixNest: repairs sorted, not lost in chat.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 84, background: 'radial-gradient(circle at 85% 20%, #0f4a34 0%, #07110d 55%)', color: '#eef8f3' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: 'linear-gradient(135deg,#7ff0c4,#0e9f6e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 34, height: 30, border: '6px solid #04150d', borderTop: 'none', borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 56, fontWeight: 800 }}>FixNest</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Repairs sorted,</div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: '#2fd49a' }}>not lost in chat.</div>
        <div style={{ marginTop: 36, fontSize: 30, color: '#a9c4b8' }}>Maintenance for landlords, managers, tenants and technicians</div>
      </div>
    ),
    size,
  );
}
