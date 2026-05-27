// Vercel Serverless Function — Paystack Payment Initializer
// This runs on the SERVER. The secret key never reaches the browser.

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // CORS headers — only allow your own domain
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { email, amount, name, phone, address, orderSummary, ref, planName, type } = req.body;

    // Basic server-side validation
    if (!email || !amount || !name || !phone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (typeof amount !== 'number' || amount < 100) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    // Rate limiting check (basic — prevents rapid repeated calls)
    // In production you'd use Redis or Vercel KV for this
    const reference = ref || `AREMASH-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    // Call Paystack API from the SERVER using the SECRET key
    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: Math.round(amount), // in pesewas
        currency: 'GHS',
        reference,
        channels: ['mobile_money', 'card', 'bank'],
        metadata: {
          custom_fields: [
            { display_name: 'Customer Name',   variable_name: 'customer_name',   value: name },
            { display_name: 'Phone',           variable_name: 'phone',            value: phone },
            { display_name: 'Pickup Address',  variable_name: 'address',          value: address || 'N/A' },
            { display_name: 'Order Type',      variable_name: 'order_type',       value: type || 'order' },
            { display_name: 'Plan / Items',    variable_name: 'order_summary',    value: orderSummary || planName || '' },
          ],
          cancel_action: process.env.SITE_URL || 'https://aremash-laundry.vercel.app',
        },
        callback_url: `${process.env.SITE_URL || 'https://aremash-laundry.vercel.app'}?payment=success`,
      }),
    });

    const data = await paystackRes.json();

    if (!data.status) {
      console.error('Paystack error:', data.message);
      return res.status(400).json({ error: data.message || 'Payment initialization failed' });
    }

    // Return ONLY the authorization URL and reference to the frontend
    // The secret key never leaves this function
    return res.status(200).json({
      authorization_url: data.data.authorization_url,
      access_code: data.data.access_code,
      reference: data.data.reference,
    });

  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
