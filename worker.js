// ============================================================
// Aremash Laundry — Cloudflare Worker v16
// Handles: static assets + API routes (Paystack + Supabase)
// ============================================================

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // ── CORS helper ──────────────────────────────────────────
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // ── API ROUTES ───────────────────────────────────────────

    // POST /api/initialize-payment
    if (url.pathname === '/api/initialize-payment' && request.method === 'POST') {
      return handleInitializePayment(request, env, corsHeaders);
    }

    // POST /api/verify-payment
    if (url.pathname === '/api/verify-payment' && request.method === 'POST') {
      return handleVerifyPayment(request, env, corsHeaders);
    }

    // POST /api/save-booking
    if (url.pathname === '/api/save-booking' && request.method === 'POST') {
      return handleSaveBooking(request, env, corsHeaders);
    }

    // GET /api/orders (admin)
    if (url.pathname === '/api/orders' && request.method === 'GET') {
      return handleGetOrders(request, env, corsHeaders);
    }

    // GET /api/subscriptions (admin)
    if (url.pathname === '/api/subscriptions' && request.method === 'GET') {
      return handleGetSubscriptions(request, env, corsHeaders);
    }

    // GET /api/bookings (admin)
    if (url.pathname === '/api/bookings' && request.method === 'GET') {
      return handleGetBookings(request, env, corsHeaders);
    }

    // ── STATIC ASSETS (serve the React site) ────────────────
    return env.ASSETS.fetch(request);
  },
};

// ============================================================
// PAYSTACK — Initialize Payment
// ============================================================
async function handleInitializePayment(request, env, corsHeaders) {
  try {
    const body = await request.json();
    const { email, amount, name, phone, address, orderSummary, planName, type } = body;

    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount,
        metadata: { name, phone, address, orderSummary, planName, type },
        callback_url: `https://${new URL(request.url).hostname}/payment-callback`,
      }),
    });

    const data = await paystackRes.json();

    if (!data.status) {
      return jsonResponse({ error: data.message || 'Payment init failed' }, 400, corsHeaders);
    }

    return jsonResponse({
      authorization_url: data.data.authorization_url,
      reference: data.data.reference,
    }, 200, corsHeaders);

  } catch (err) {
    return jsonResponse({ error: 'Server error: ' + err.message }, 500, corsHeaders);
  }
}

// ============================================================
// PAYSTACK — Verify Payment + Save to Supabase
// ============================================================
async function handleVerifyPayment(request, env, corsHeaders) {
  try {
    const { reference } = await request.json();

    const paystackRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` },
    });

    const data = await paystackRes.json();

    if (!data.status || data.data.status !== 'success') {
      return jsonResponse({ verified: false, error: 'Payment not successful' }, 400, corsHeaders);
    }

    const meta = data.data.metadata || {};
    const type = meta.type || 'order';

    // ── Save to Supabase based on payment type ──────────────
    if (type === 'order') {
      await supabaseInsert(env, 'orders', {
        customer_name: meta.name,
        customer_email: data.data.customer.email,
        customer_phone: meta.phone,
        pickup_address: meta.address,
        order_summary: meta.orderSummary,
        total_amount: data.data.amount / 100,
        paystack_reference: reference,
        payment_status: 'paid',
      });
    }

    if (type === 'subscription') {
      await supabaseInsert(env, 'subscriptions', {
        customer_name: meta.name,
        customer_email: data.data.customer.email,
        customer_phone: meta.phone,
        plan_name: meta.planName,
        plan_price: data.data.amount / 100,
        paystack_reference: reference,
        payment_status: 'active',
      });
    }

    return jsonResponse({ verified: true, reference }, 200, corsHeaders);

  } catch (err) {
    return jsonResponse({ error: 'Server error: ' + err.message }, 500, corsHeaders);
  }
}

// ============================================================
// SUPABASE — Save Booking (no payment needed)
// ============================================================
async function handleSaveBooking(request, env, corsHeaders) {
  try {
    const body = await request.json();

    await supabaseInsert(env, 'bookings', {
      customer_name: body.name,
      customer_phone: body.phone,
      pickup_address: body.address,
      service_type: body.service,
      pickup_date: body.date,
      pickup_time: body.time,
      notes: body.notes || '',
      status: 'pending',
    });

    return jsonResponse({ success: true }, 200, corsHeaders);

  } catch (err) {
    return jsonResponse({ error: 'Server error: ' + err.message }, 500, corsHeaders);
  }
}

// ============================================================
// ADMIN — Get Orders
// ============================================================
async function handleGetOrders(request, env, corsHeaders) {
  try {
    const data = await supabaseSelect(env, 'orders', 'created_at.desc');
    return jsonResponse(data, 200, corsHeaders);
  } catch (err) {
    return jsonResponse({ error: err.message }, 500, corsHeaders);
  }
}

// ============================================================
// ADMIN — Get Subscriptions
// ============================================================
async function handleGetSubscriptions(request, env, corsHeaders) {
  try {
    const data = await supabaseSelect(env, 'subscriptions', 'created_at.desc');
    return jsonResponse(data, 200, corsHeaders);
  } catch (err) {
    return jsonResponse({ error: err.message }, 500, corsHeaders);
  }
}

// ============================================================
// ADMIN — Get Bookings
// ============================================================
async function handleGetBookings(request, env, corsHeaders) {
  try {
    const data = await supabaseSelect(env, 'bookings', 'created_at.desc');
    return jsonResponse(data, 200, corsHeaders);
  } catch (err) {
    return jsonResponse({ error: err.message }, 500, corsHeaders);
  }
}

// ============================================================
// SUPABASE HELPERS
// ============================================================
async function supabaseInsert(env, table, data) {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': env.SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${env.SUPABASE_SERVICE_KEY}`,
      'Prefer': 'return=minimal',
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Supabase insert failed: ${err}`);
  }

  return true;
}

async function supabaseSelect(env, table, order = 'created_at.desc') {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/${table}?order=${order}`, {
    headers: {
      'apikey': env.SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${env.SUPABASE_SERVICE_KEY}`,
    },
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Supabase select failed: ${err}`);
  }

  return res.json();
}

// ============================================================
// UTILITY
// ============================================================
function jsonResponse(data, status = 200, corsHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}
