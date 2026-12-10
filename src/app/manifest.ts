import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return { name: 'FixNest', short_name: 'FixNest', description: 'Maintenance requests for landlords, property managers, tenants and technicians', start_url: '/', display: 'standalone', background_color: '#07110d', theme_color: '#07110d', icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }] };
}
