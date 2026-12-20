import { ImageResponse } from 'next/og';

export const alt = 'Khaled Bin Aziz: Mac apps';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#07070a',
          color: '#f5f5f7',
        }}
      >
        <div style={{ display: 'flex', fontSize: 32 }}>Khaled Bin Aziz</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 80, lineHeight: 1.1 }}>
          <span>Mac apps you</span>
          <span style={{ color: '#a99cff' }}>buy once.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 28 }}>www.khaledbinaziz.com</div>
      </div>
    ),
    size
  );
}
