// Vercel Serverless Function — Paystack Payment Verifier
// Verifies a transaction reference directly with Paystack on the server
// Never trust the frontend alone — always verify server-side

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { reference } = req.body;

    if (!reference || typeof reference !== 'string') {
      return res.status(400).json({ error: 'Invalid reference' });
    }

    // Sanitize reference — alphanumeric, dashes, underscores only
    if (!/^[A-Za-z0-9\-_]+$/.test(reference)) {
      return res.status(400).json({ error: 'Invalid reference format' });
    }

    // Verify directly with Paystack using SECRET key on the server
    const paystackRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const data = await paystackRes.json();

    if (!data.status) {
      return res.status(400).json({ error: 'Verification failed', message: data.message });
    }

    const transaction = data.data;

    // Only return success if Paystack confirms payment
    if (transaction.status !== 'success') {
      return res.status(400).json({
        verified: false,
        status: transaction.status,
        message: 'Payment not completed',
      });
    }

    // Payment confirmed — return safe summary to frontend
    return res.status(200).json({
      verified: true,
      status: transaction.status,
      reference: transaction.reference,
      amount: transaction.amount / 100, // convert back from pesewas to GHS
      currency: transaction.currency,
      customer: {
        email: transaction.customer.email,
        name: transaction.metadata?.custom_fields?.find(f => f.variable_name === 'customer_name')?.value || '',
        phone: transaction.metadata?.custom_fields?.find(f => f.variable_name === 'phone')?.value || '',
      },
      paid_at: transaction.paid_at,
    });

  } catch (err) {
    console.error('Verification error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
