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
          background: '#f6f4ef',
          color: '#141414',
        }}
      >
        <div style={{ display: 'flex', fontSize: 32 }}>Khaled Bin Aziz</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 80, lineHeight: 1.1 }}>
          <span>Mac apps that fix</span>
          <span style={{ color: '#3b35e8' }}>everyday annoyances.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 28 }}>www.khaledbinaziz.com</div>
      </div>
    ),
    size
  );
}
