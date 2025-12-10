import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const size = {
  width: 180,
  height: 180,
}
 
export const contentType = 'image/png'
 
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 120,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: '#1f2937',
        }}
      >
        JG
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#ef4444',
            marginLeft: 8,
            marginTop: 60,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
