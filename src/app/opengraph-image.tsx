import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { serviceProfileGet } from './modules/profile/services';

const profile = serviceProfileGet();

export const alt = `${profile.name} · ${profile.role.es} / ${profile.role.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const photo = await readFile(join(process.cwd(), 'public/me.jpg'));
const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

export default async function Image() {
  const handle = profile.links.github.replace(/^https?:\/\//, '');

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#07080c',
        backgroundImage:
          'radial-gradient(circle at 85% 10%, rgba(167,139,250,0.28), transparent 45%), radial-gradient(circle at 10% 100%, rgba(34,211,238,0.16), transparent 40%)',
        color: '#f4f5f9',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 56 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={220}
          height={220}
          style={{
            borderRadius: 9999,
            border: '6px solid rgba(167,139,250,0.7)',
            objectFit: 'cover',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 34, color: '#b4bacd' }}>Hola, soy</div>
          <div
            style={{
              fontSize: 104,
              fontWeight: 700,
              lineHeight: 1.05,
              backgroundImage: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, marginTop: 12 }}>{profile.role.es}</div>
          <div style={{ fontSize: 30, color: '#b4bacd', marginTop: 6 }}>{profile.role.en}</div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 40,
          borderTop: '2px solid rgba(255,255,255,0.12)',
          paddingTop: 32,
          fontSize: 24,
          color: '#b4bacd',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="52" height="52" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#a78bfa" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <path
              d="M9.5 24 L16 8 L22.5 24"
              fill="none"
              stroke="url(#g)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="19" r="2.1" fill="#22d3ee" />
          </svg>
          {profile.school.es}
        </div>
        <div style={{ display: 'flex', flexShrink: 0, color: '#f4f5f9' }}>{handle}</div>
      </div>
    </div>,
    { ...size }
  );
}
