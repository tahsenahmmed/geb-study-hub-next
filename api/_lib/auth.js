const { createClient } = require('@supabase/supabase-js');

async function getUserContext(req) {
  const authorization = req.headers.authorization || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!token) return { error: { status: 401, message: 'Sign in to continue.' } };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return { error: { status: 503, message: 'Supabase is not configured on the server.' } };

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } }
  });
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return { error: { status: 401, message: 'Your session is invalid or expired. Sign in again.' } };
  return { supabase, user: data.user };
}

function send(res, status, body) {
  res.status(status).setHeader('Cache-Control', 'no-store').json(body);
}

module.exports = { getUserContext, send };