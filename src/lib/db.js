import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
// Dual-Mode Live Database Client for kenya-fintech-app
// 1. Automatically uses Supabase PostgreSQL when VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are set in .env
// 2. Seamlessly uses Web Copilot's built-in persistent local database (/api/app-db) when offline or unconfigured

const PROJECT_SLUG = 'kenya-fintech-app';
const SUPABASE_URL = (import.meta.env?.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const SUPABASE_KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || '';
const LOCAL_DB_ENDPOINT = window.location.protocol + '//' + window.location.hostname + ':3000/api/app-db';

const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY);

function sbHeaders() {
  return {
    'Content-Type': 'application/json',
    apikey: SUPABASE_KEY,
    Authorization: 'Bearer ' + SUPABASE_KEY,
    Prefer: 'return=representation',
  };
}

export const db = {
  mode: hasSupabase ? 'supabase' : 'local_persistent',

  async list(table = 'records') {
    if (hasSupabase) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.desc`, {
        headers: sbHeaders(),
      });
      if (!res.ok) throw new Error('Supabase select failed: ' + res.status);
      return await res.json();
    }
    const res = await fetch(`${LOCAL_DB_ENDPOINT}?project=${encodeURIComponent(PROJECT_SLUG)}&table=${encodeURIComponent(table)}`);
    const data = await res.json();
    return Array.isArray(data.rows) ? data.rows : [];
  },

  async insert(table = 'records', record = {}) {
    if (hasSupabase) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders(),
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error('Supabase insert failed: ' + res.status);
      const rows = await res.json();
      return rows[0] || record;
    }
    const res = await fetch(LOCAL_DB_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project: PROJECT_SLUG, table, record }),
    });
    const data = await res.json();
    return data.record;
  },

  async update(table = 'records', id, patch = {}) {
    if (hasSupabase) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: sbHeaders(),
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error('Supabase update failed: ' + res.status);
      return await res.json();
    }
    const res = await fetch(LOCAL_DB_ENDPOINT, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project: PROJECT_SLUG, table, id, patch }),
    });
    const data = await res.json();
    return data.rows || [];
  },

  async remove(table = 'records', id) {
    if (hasSupabase) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: sbHeaders(),
      });
      if (!res.ok) throw new Error('Supabase delete failed: ' + res.status);
      return true;
    }
    await fetch(
      `${LOCAL_DB_ENDPOINT}?project=${encodeURIComponent(PROJECT_SLUG)}&table=${encodeURIComponent(table)}&id=${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    return true;
  },
};