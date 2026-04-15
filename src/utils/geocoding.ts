export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
          'User-Agent': 'MapApp-Project/1.0'
        }
      }
    );
    
    if (!response.ok) {
      throw new Error('Geocoding service failed');
    }
    
    const data = await response.json();
    return data.display_name || `Location at ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return `Location at ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  }
}
