// lib/wablas.ts

export async function sendWA(phone: string, message: string) {
  const domain = process.env.WABLAS_DOMAIN;
  const token = process.env.WABLAS_API_KEY;

  try {
    const response = await fetch(`${domain}/api/send-message`, {
      method: 'POST',
      headers: {
        'Authorization': token || '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phone: phone,
        message: message,
      }),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Wablas Error:', error);
    return { status: false, error };
  }
}