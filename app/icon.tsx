import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#131210',
          color: '#FBFBF9',
          fontSize: 340,
          fontWeight: 800,
          fontFamily: 'serif',
          borderRadius: 96,
        }}
      >
        R
      </div>
    ),
    size,
  );
}
