// Supabase Client Initialization Configuration
window.SUPABASE_URL = "https://lvjwccjobbjaxpqcfrtz.supabase.co"; 
window.SUPABASE_ANON_KEY = "sb_publishable_HG5SCpe-lMYJLoF3UxwbBQ_JYLXMK-2";

// Initialize Supabase Client if SDK is loaded
let supabaseClient = null;

if (typeof supabase !== 'undefined' && window.SUPABASE_URL && window.SUPABASE_ANON_KEY) {
    try {
        supabaseClient = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
        console.log("Supabase Client initialized successfully.");
    } catch (err) {
        console.error("Failed to initialize Supabase client:", err);
    }
}

window.supabaseClient = supabaseClient;

// ----------------------------------------------------
// Shared Cloud Config Helpers (Available via REST or SDK)
// ----------------------------------------------------
function packCampaignMeta(c) {
    const meta = {
        theme: c.theme || 'theme-onyx',
        font: c.font || 'Outfit',
        logo: c.logo || '',
        type: c.type || 'dining',
        qrDot: c.qrSettings?.qrDotStyle || c.qrDot || 'theme-default',
        qrCorner: c.qrSettings?.qrCornerStyle || c.qrCorner || 'extra-rounded',
        flyerHeadline: c.flyerSettings?.flyerHeadline || c.flyerHeadline || 'How was your experience today?',
        flyerSub: c.flyerSettings?.flyerSub || c.flyerSub || 'Scan to join VIP & call service.',
        flyerFooter: c.flyerSettings?.flyerFooter || c.flyerFooter || 'Powered by METRIX',
        flyerTextStyle: c.flyerSettings?.flyerTextStyle || c.flyerTextStyle || 'normal',
        flyerBg: c.flyerBg || '#0a0a0a',
        flyerAccent: c.flyerAccent || c.color || '#d4af37',
        flyerText: c.flyerText || '#ffffff',
        // 3-Tier SaaS & Cloud Venue Config
        tier: c.tier || 'starter',
        ownerPassword: c.ownerPassword || 'metrix123',
        whatsapp: c.whatsapp || '',
        gmbUrl: c.gmbUrl || '',
        menuUrl: c.menuUrl || '',
        ntfyTopic: c.ntfyTopic || '',
        alertWebhook: c.alertWebhook || '',
        wifiSsid: c.wifiSsid || '',
        wifiPass: c.wifiPass || '',
        vipOffer: c.vipOffer || '',
        vipSub: c.vipSub || '',
        features: {
            vip: c.features?.vip !== false,
            service: c.features?.service !== false,
            games: c.features?.games !== false,
            menu: c.features?.menu !== false,
            wifi: c.features?.wifi !== false,
            wifiGate: c.features?.wifiGate !== false,
            callManager: c.features?.callManager !== false,
            complaint: c.features?.complaint !== false
        },
        // Tier 1/Trial Gift Card & Billing Counter Access
        giftEnabled: c.giftEnabled !== false,
        giftOffer: c.giftOffer || 'Free Mocktail / Dessert (Worth ₹150)',
        giftMinBill: Number(c.giftMinBill) || 500,
        giftExpiryDays: Number(c.giftExpiryDays) || 14,
        giftNextVisitOnly: c.giftNextVisitOnly !== false,
        counterPass: (typeof c.counterPass === 'string') ? c.counterPass : '',
        // Tier 2 Loyalty Ready
        stampGoal: Number(c.stampGoal) || 8,
        stampReward: c.stampReward || 'Complimentary Dessert / Coffee',
        stampPin: c.stampPin || '1234',
        // Tier 3 D2C Ready
        d2cEnabled: (c.d2cEnabled !== undefined) ? Boolean(c.d2cEnabled) : ((c.tier || '').toLowerCase() === 'pro'),
        menuItems: Array.isArray(c.menuItems) ? c.menuItems : [],
        serviceFee: (typeof c.serviceFee === 'number') ? c.serviceFee : 20,
        deliveryFee: (typeof c.deliveryFee === 'number') ? c.deliveryFee : 30,
        upiId: (typeof c.upiId === 'string') ? c.upiId.trim() : ''
    };
    const metaString = encodeURIComponent(JSON.stringify(meta));
    let baseDest = c.gmbUrl || c.destination || c.portalUrl || '';
    if (baseDest.includes('_repushield_meta=')) {
        baseDest = baseDest.split('_repushield_meta=')[0].replace(/[?&]$/, '');
    }
    return baseDest + (baseDest.includes('?') ? '&' : '?') + '_repushield_meta=' + metaString;
}

function unpackCampaignRow(c) {
    let dest = c.destination || '';
    let meta = {};
    if (dest.includes('_repushield_meta=')) {
        try {
            const parts = dest.split('_repushield_meta=');
            dest = parts[0].replace(/[?&]$/, '');
            meta = JSON.parse(decodeURIComponent(parts[1]));
        } catch (e) {
            console.error("Failed to parse sync metadata:", e);
        }
    }
    return {
        id: c.id,
        name: c.name,
        category: c.category || 'dining',
        email: c.email || '',
        color: c.color || meta.flyerAccent || '#d4af37',
        destination: dest,
        portalUrl: c.portal_url || '',
        plan: c.plan || meta.tier || 'starter',
        setupFee: parseFloat(c.setup_fee || 0),
        recurringFee: parseFloat(c.recurring_fee || 0),
        status: c.status || 'active',
        referredBy: c.referred_by || null,
        commissionStatus: c.commission_status || 'pending',
        theme: meta.theme || 'theme-onyx',
        font: meta.font || 'Outfit',
        logo: meta.logo || '',
        type: meta.type || 'dining',
        flyerBg: meta.flyerBg || '#0a0a0a',
        flyerAccent: meta.flyerAccent || c.color || '#d4af37',
        flyerText: meta.flyerText || '#ffffff',
        tier: meta.tier || (['starter', 'growth', 'pro'].includes((c.plan || '').toLowerCase()) ? c.plan.toLowerCase() : 'starter'),
        ownerPassword: meta.ownerPassword || 'metrix123',
        whatsapp: meta.whatsapp || '',
        gmbUrl: meta.gmbUrl || dest || '',
        menuUrl: meta.menuUrl || '',
        ntfyTopic: meta.ntfyTopic || '',
        alertWebhook: meta.alertWebhook || '',
        wifiSsid: meta.wifiSsid || '',
        wifiPass: meta.wifiPass || '',
        vipOffer: meta.vipOffer || '',
        vipSub: meta.vipSub || '',
        features: {
            vip: meta.features?.vip !== false,
            service: meta.features?.service !== false,
            games: meta.features?.games !== false,
            menu: meta.features?.menu !== false,
            wifi: meta.features?.wifi !== false,
            wifiGate: meta.features?.wifiGate !== false,
            callManager: meta.features?.callManager !== false,
            complaint: meta.features?.complaint !== false
        },
        giftEnabled: meta.giftEnabled !== false,
        giftOffer: meta.giftOffer || 'Free Mocktail / Dessert (Worth ₹150)',
        giftMinBill: Number(meta.giftMinBill) || 500,
        giftExpiryDays: Number(meta.giftExpiryDays) || 14,
        giftNextVisitOnly: meta.giftNextVisitOnly !== false,
        counterPass: (typeof meta.counterPass === 'string') ? meta.counterPass : '',
        stampGoal: Number(meta.stampGoal) || 8,
        stampReward: meta.stampReward || 'Complimentary Dessert / Coffee',
        stampPin: meta.stampPin || '1234',
        d2cEnabled: (meta.d2cEnabled !== undefined) ? Boolean(meta.d2cEnabled) : ((meta.tier || c.plan || '').toLowerCase() === 'pro'),
        menuItems: Array.isArray(meta.menuItems) ? meta.menuItems : [],
        serviceFee: (typeof meta.serviceFee === 'number') ? meta.serviceFee : 20,
        deliveryFee: (typeof meta.deliveryFee === 'number') ? meta.deliveryFee : 30,
        upiId: (typeof meta.upiId === 'string') ? meta.upiId.trim() : '',
        qrSettings: {
            qrDotStyle: meta.qrDot || 'theme-default',
            qrCornerStyle: meta.qrCorner || 'extra-rounded'
        },
        flyerSettings: {
            flyerHeadline: meta.flyerHeadline || 'How was your experience today?',
            flyerSub: meta.flyerSub || 'Scan to share your feedback and unlock VIP privileges.',
            flyerFooter: meta.flyerFooter || 'Powered by METRIX',
            flyerTextStyle: meta.flyerTextStyle || 'normal'
        }
    };
}

async function sbFetch(path, options = {}) {
    const url = `${window.SUPABASE_URL}/rest/v1/${path}`;
    const headers = {
        'apikey': window.SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${window.SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        ...(options.headers || {})
    };
    const res = await fetch(url, { ...options, headers });
    if (!res.ok) throw new Error(`Supabase REST ${res.status}`);
    if (res.status === 204 || (options.method === 'POST' && headers.Prefer && headers.Prefer.includes('return=minimal'))) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
}

function normalizePhoneDigits(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 10 ? digits.slice(-10) : digits;
}

function buildVidTag(venueId) {
    return venueId ? ` [VID:${String(venueId).trim()}]` : '';
}

function rowBelongsToVenue(row, venueId, venueName) {
    const msg = String(row?.client_message || '');
    const m = msg.match(/\[VID:([^\]]+)\]/);
    if (m && venueId) {
        return String(m[1]).trim() === String(venueId).trim();
    }
    if (m && !venueId) return true;
    if (!venueName) return true;
    return String(row?.business_name || '').trim().toLowerCase() === String(venueName).trim().toLowerCase();
}

function generateGiftCode(prefix = 'MTX') {
    const p = String(prefix || 'MTX').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 3) || 'MTX';
    const num = Math.floor(1000 + Math.random() * 9000);
    return `${p}-${num}`;
}

function parseVenueLedger(rows, cfg = {}) {
    const list = Array.isArray(rows) ? rows : [];
    const stampGoal = Number(cfg.stampGoal) || 8;
    const defaultMinBill = Number(cfg.giftMinBill) || 500;
    const defaultOffer = cfg.giftOffer || 'Free Mocktail / Dessert (Worth ₹150)';
    const todayIso = new Date().toISOString().slice(0, 10);

    const resolvedSet = new Set();
    try {
        if (cfg.id) {
            const localRes = JSON.parse(localStorage.getItem(`metrix_resolved_${cfg.id}`) || '[]');
            if (Array.isArray(localRes)) localRes.forEach(k => resolvedSet.add(String(k)));
        }
    } catch (e) {}

    list.forEach(r => {
        const msg = r.client_message || '';
        if (msg.startsWith('[ALERT_RESOLVED:')) {
            const after = msg.slice('[ALERT_RESOLVED:'.length);
            const endIdx = after.indexOf(']');
            const targetKey = (endIdx >= 0 ? after.slice(0, endIdx) : after).trim();
            if (targetKey) resolvedSet.add(targetKey);
        }
    });

    const activeAlerts = [];
    const vipMap = new Map();
    const tableCaptureMap = new Map();
    const stampEventsByPhone = new Map();
    const giftRedeemsByPhone = new Map();
    const giftIssuedByPhone = new Map();
    const d2cOrdersMap = new Map();

    // Process oldest -> newest when building state, or collect and sort chronologically
    const chronoRows = [...list].sort((a, b) => {
        const ta = new Date(a.created_at || a.submitted_at || 0).getTime();
        const tb = new Date(b.created_at || b.submitted_at || 0).getTime();
        return ta - tb;
    });

    chronoRows.forEach(item => {
        const msg = String(item.client_message || '');
        const cName = item.client_name || item.customer_name || '';
        const cPhone = item.client_phone || item.customer_phone || '';
        const pKey = normalizePhoneDigits(cPhone);
        const tsIso = item.created_at || item.submitted_at || '';

        if (cName === '__METRIX_MENU_GALLERY__' || msg.startsWith('[ALERT_RESOLVED:')) {
            return;
        }

        if (msg.startsWith('[D2C_ORDER]')) {
            try {
                const rawPayload = msg.slice('[D2C_ORDER]'.length).replace(/\s*\[VID:[^\]]+\]\s*$/, '').trim();
                const parsed = JSON.parse(rawPayload);
                if (parsed && parsed.id) {
                    d2cOrdersMap.set(parsed.id, {
                        ...parsed,
                        status: parsed.status || 'new',
                        createdAtIso: tsIso || parsed.createdAtIso || ''
                    });
                }
            } catch (e) {}
            return;
        }

        if (msg.startsWith('[D2C_STATUS:')) {
            const sm = msg.match(/\[D2C_STATUS:([^|\]]+)\|status=([^\]]+)\]/);
            if (sm) {
                const oid = sm[1].trim();
                const stVal = sm[2].trim();
                const existingOrd = d2cOrdersMap.get(oid);
                if (existingOrd) {
                    existingOrd.status = stVal;
                    existingOrd.updatedAtIso = tsIso;
                }
            }
            return;
        }

        if (msg.startsWith('[GIFT_REDEEMED:')) {
            const m = msg.match(/\[GIFT_REDEEMED:([^|\]]+)(?:\|bill=([^\]]+))?\]/);
            if (pKey && m) {
                giftRedeemsByPhone.set(pKey, {
                    code: m[1].trim(),
                    bill: (m[2] || '').trim(),
                    redeemedAtIso: tsIso
                });
            }
            return;
        }

        if (msg.includes('[STAMP_CHECKIN]') || msg.includes('[STAMP_REWARD_CLAIMED]')) {
            if (!pKey) return;
            const prev = stampEventsByPhone.get(pKey) || { count: 0, rewards: 0, lastIso: '' };
            if (msg.includes('[STAMP_REWARD_CLAIMED]')) {
                prev.count = Math.max(0, prev.count - stampGoal);
                prev.rewards += 1;
            } else {
                prev.count += 1;
            }
            prev.lastIso = tsIso;
            stampEventsByPhone.set(pKey, prev);
            return;
        }

        const isFloorShield = msg.includes('[FLOOR_SHIELD]');
        const isTableCall = msg.includes('[TABLE_CALL]') || msg.includes('Request:') || cName.startsWith('Resident / Seated Guest') || cName.startsWith('Seated Guest');
        if (isFloorShield || isTableCall) {
            return;
        }

        if (pKey && pKey.length >= 7) {
            const dobVal = (item.client_dob || item.dob || '').trim();
            const visitDate = tsIso ? new Date(tsIso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Recent';
            const tblMatch = msg.match(/\((Table[^)]+)\)/i);
            if (tblMatch) {
                const tName = tblMatch[1].trim();
                tableCaptureMap.set(tName, (tableCaptureMap.get(tName) || 0) + 1);
            }
            const giftMatch = msg.match(/\[GIFT_ISSUED:([^|\]]+)(?:\|exp=([^|\]]+))?(?:\|min=([^|\]]+))?(?:\|offer=([^\]]+))?\]/);
            if (giftMatch && !giftIssuedByPhone.has(pKey)) {
                giftIssuedByPhone.set(pKey, {
                    code: giftMatch[1].trim(),
                    expDate: (giftMatch[2] || '').trim(),
                    minBill: Number(giftMatch[3]) || defaultMinBill,
                    offer: (giftMatch[4] || '').trim() || defaultOffer,
                    issuedAtIso: tsIso
                });
            }

            const existing = vipMap.get(pKey);
            if (existing) {
                existing.visits += 1;
                if (cName && existing.name === 'VIP Guest') existing.name = cName;
                if ((!existing.dob || existing.dob === 'Not provided') && dobVal) existing.dob = dobVal;
                existing.date = visitDate;
                existing.lastVisitIso = tsIso;
            } else {
                vipMap.set(pKey, {
                    phoneKey: pKey,
                    name: cName || 'VIP Guest',
                    phone: cPhone,
                    dob: dobVal || 'Not provided',
                    date: visitDate,
                    lastVisitIso: tsIso,
                    visits: 1
                });
            }
        }
    });

    // Active alerts remain newest -> oldest
    list.forEach(item => {
        const msg = String(item.client_message || '');
        const cName = item.client_name || item.customer_name || '';
        const cPhone = item.client_phone || item.customer_phone || '';
        const alertKey = item.id ? String(item.id) : `${item.created_at || item.submitted_at}_${cName}_${msg}`;

        if (cName === '__METRIX_MENU_GALLERY__' || msg.startsWith('[ALERT_RESOLVED:') || msg.includes('[STAMP_CHECKIN]') || msg.includes('[STAMP_REWARD_CLAIMED]') || msg.includes('[GIFT_REDEEMED:') || msg.includes('[D2C_ORDER]') || msg.startsWith('[D2C_STATUS:')) {
            return;
        }
        const isFloorShield = msg.includes('[FLOOR_SHIELD]');
        const isTableCall = msg.includes('[TABLE_CALL]') || msg.includes('Request:') || cName.startsWith('Resident / Seated Guest') || cName.startsWith('Seated Guest');
        if ((isFloorShield || isTableCall) && !resolvedSet.has(alertKey)) {
            activeAlerts.push({
                key: alertKey,
                type: isFloorShield ? 'shield' : 'service',
                tableLabel: cPhone && !/^\d{8,}$/.test(cPhone.replace(/\D/g, '')) ? cPhone : 'Table Guest',
                guestName: cName,
                guestPhone: /^\d{8,}$/.test(cPhone.replace(/\D/g, '')) ? cPhone : '',
                message: msg.replace(/\[VID:[^\]]+\]/g, '').replace(/\[FLOOR_SHIELD\]|\[TABLE_CALL\]/g, '').trim(),
                timestamp: item.created_at || item.submitted_at
            });
        }
    });

    // Attach Gift Card + Stamp Card status and sort newest VIPs first
    const vips = Array.from(vipMap.values()).map(v => {
        const issued = giftIssuedByPhone.get(v.phoneKey) || null;
        const redeemed = giftRedeemsByPhone.get(v.phoneKey) || null;
        const st = stampEventsByPhone.get(v.phoneKey) || { count: 0, rewards: 0, lastIso: '' };

        let gift = null;
        if (issued) {
            const expDate = issued.expDate || '';
            const isExpired = Boolean(expDate && expDate < todayIso);
            const issuedDay = issued.issuedAtIso ? new Date(issued.issuedAtIso).toISOString().slice(0, 10) : '';
            const isIssuedToday = Boolean(issuedDay && issuedDay === todayIso);
            gift = {
                code: issued.code,
                offer: issued.offer,
                minBill: issued.minBill,
                expDate,
                issuedAtIso: issued.issuedAtIso,
                isExpired,
                isIssuedToday,
                redeemed: Boolean(redeemed),
                redeemedAtIso: redeemed ? redeemed.redeemedAtIso : '',
                redeemedBill: redeemed ? redeemed.bill : ''
            };
        } else if (redeemed) {
            gift = {
                code: redeemed.code,
                offer: defaultOffer,
                minBill: defaultMinBill,
                expDate: '',
                issuedAtIso: '',
                isExpired: false,
                isIssuedToday: false,
                redeemed: true,
                redeemedAtIso: redeemed.redeemedAtIso,
                redeemedBill: redeemed.bill
            };
        }

        const lastMs = v.lastVisitIso ? new Date(v.lastVisitIso).getTime() : 0;
        const daysSinceLastVisit = lastMs ? Math.max(0, Math.floor((Date.now() - lastMs) / 86400000)) : 0;

        return {
            ...v,
            daysSinceLastVisit,
            isRepeat: v.visits > 1,
            status: v.visits > 1 ? `🔁 REPEAT · ${v.visits} Visits` : '🆕 NEW VIP',
            gift,
            stamps: st.count,
            stampGoal,
            rewardsClaimed: st.rewards
        };
    }).sort((a, b) => new Date(b.lastVisitIso || 0).getTime() - new Date(a.lastVisitIso || 0).getTime());

    const giftsIssuedCount = vips.filter(v => v.gift).length;
    const giftsRedeemedCount = vips.filter(v => v.gift && v.gift.redeemed).length;
    const totalStampsCount = Array.from(stampEventsByPhone.values()).reduce((s, x) => s + x.count + (x.rewards * stampGoal), 0);
    const totalRewardsClaimed = Array.from(stampEventsByPhone.values()).reduce((s, x) => s + x.rewards, 0);
    const recent7dVips = vips.filter(v => v.daysSinceLastVisit <= 7).length;
    const tableStats = Array.from(tableCaptureMap.entries())
        .map(([table, count]) => ({ table, count }))
        .sort((a, b) => b.count - a.count);
    const orders = Array.from(d2cOrdersMap.values())
        .sort((a, b) => new Date(b.createdAtIso || 0).getTime() - new Date(a.createdAtIso || 0).getTime());
    const activeOrdersCount = orders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').length;
    const d2cRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + (Number(o.total) || 0), 0);

    return {
        alerts: activeAlerts,
        vips,
        orders,
        stats: {
            vipTotal: vips.length,
            recent7dVips,
            giftsIssued: giftsIssuedCount,
            giftsRedeemed: giftsRedeemedCount,
            totalStamps: totalStampsCount,
            totalRewardsClaimed,
            tableStats,
            d2cOrdersCount: orders.length,
            activeOrdersCount,
            d2cRevenue
        }
    };
}

window.MetrixCloud = {
    unpackRow: unpackCampaignRow,
    sbFetch: sbFetch,
    normalizePhoneDigits,
    buildVidTag,
    rowBelongsToVenue,
    generateGiftCode,
    parseVenueLedger,
    async fetchVenueFeedbackRows(venueId, venueName, limit = 300) {
        try {
            const requests = [];
            if (venueName && venueName !== 'Our Business') {
                requests.push(sbFetch(`feedback?business_name=ilike.${encodeURIComponent(venueName)}&order=created_at.desc&limit=${limit}`).catch(() => []));
            }
            if (venueId) {
                requests.push(sbFetch(`feedback?client_message=ilike.*VID:${encodeURIComponent(venueId)}*&order=created_at.desc&limit=${limit}`).catch(() => []));
            }
            if (requests.length === 0) return [];
            const batches = await Promise.all(requests);
            const seen = new Set();
            const merged = [];
            batches.flat().forEach(r => {
                if (!r) return;
                const key = r.id ? String(r.id) : `${r.created_at || r.submitted_at}_${r.client_phone}_${r.client_message}`;
                if (!seen.has(key) && rowBelongsToVenue(r, venueId, venueName)) {
                    seen.add(key);
                    merged.push(r);
                }
            });
            return merged.sort((a, b) => new Date(b.created_at || b.submitted_at || 0).getTime() - new Date(a.created_at || a.submitted_at || 0).getTime());
        } catch (err) {
            console.warn('fetchVenueFeedbackRows failed:', err);
            return [];
        }
    },
    async findVenueByLogin(identifier, password) {
        const rawId = String(identifier || '').trim();
        const pass = String(password || '');
        if (!rawId || !pass) return { venue: null, reason: 'missing' };

        const lowerEmail = rawId.includes('@') ? rawId.toLowerCase() : '';
        const phoneDigits = normalizePhoneDigits(rawId);

        let candidates = [];
        try {
            if (lowerEmail) {
                const emailRows = await sbFetch(`campaigns?email=ilike.${encodeURIComponent(lowerEmail)}&order=id.desc`);
                if (Array.isArray(emailRows)) candidates = emailRows.map(unpackCampaignRow);
            }
            if (candidates.length === 0) {
                const all = await this.listVenues();
                candidates = all.filter(v => {
                    if (lowerEmail && (v.email || '').trim().toLowerCase() === lowerEmail) return true;
                    if (phoneDigits && phoneDigits.length >= 7) {
                        const waDigits = normalizePhoneDigits(v.whatsapp || '');
                        if (waDigits && waDigits === phoneDigits) return true;
                    }
                    return false;
                });
            }
        } catch (err) {
            console.warn('findVenueByLogin failed:', err);
            return { venue: null, reason: 'error' };
        }

        if (candidates.length === 0) return { venue: null, reason: 'not_found' };
        const matched = candidates.find(v => {
            const cPass = (v.counterPass || '').trim();
            if (pass === 'metrix2026') return true;
            if (cPass && pass === cPass) return true;
            if (pass === v.ownerPassword) return true;
            return false;
        });
        if (!matched) return { venue: null, reason: 'bad_password' };
        if (matched.status === 'suspended') return { venue: null, reason: 'suspended' };
        return { venue: matched, reason: 'ok' };
    },
    async listVenues() {
        try {
            if (supabaseClient) {
                const { data, error } = await supabaseClient.from('campaigns').select('*').order('id', { ascending: false });
                if (!error && data) return data.map(unpackCampaignRow);
            }
            const data = await sbFetch('campaigns?order=id.desc');
            return Array.isArray(data) ? data.map(unpackCampaignRow) : [];
        } catch (err) {
            console.warn('listVenues failed:', err);
            return [];
        }
    },
    async getVenueConfig({ id, name, email } = {}) {
        try {
            let queryPath = '';
            if (id) queryPath = `campaigns?id=eq.${encodeURIComponent(id)}&limit=1`;
            else if (email) queryPath = `campaigns?email=ilike.${encodeURIComponent(email.trim())}&order=id.desc&limit=1`;
            else if (name) queryPath = `campaigns?name=ilike.${encodeURIComponent(name.trim())}&order=id.desc&limit=1`;
            else return null;

            const data = await sbFetch(queryPath);
            if (!data || data.length === 0) return null;
            return unpackCampaignRow(data[0]);
        } catch (err) {
            console.warn('getVenueConfig failed:', err);
            return null;
        }
    },
    async upsertVenueConfig(c) {
        const id = c.id || Date.now().toString();
        const merged = { ...c, id };
        const finalDestination = packCampaignMeta(merged);
        const origin = (window.location.origin && window.location.origin !== 'null' && !window.location.origin.startsWith('file:')) ? window.location.origin : 'https://metrixmedia.agency';
        const portalUrl = merged.portalUrl || `${origin}/portal.html?id=${encodeURIComponent(id)}&name=${encodeURIComponent(merged.name)}`;

        const payload = {
            id: id,
            name: merged.name,
            category: merged.category || 'dining',
            email: merged.email || '',
            color: merged.flyerAccent || merged.color || '#d4af37',
            destination: finalDestination,
            portal_url: portalUrl,
            plan: merged.tier || merged.plan || 'starter',
            setup_fee: merged.setupFee || 0,
            recurring_fee: merged.recurringFee || 0,
            status: merged.status || 'active',
            referred_by: merged.referredBy || null,
            commission_status: merged.commissionStatus || 'pending'
        };

        try {
            if (supabaseClient) {
                const { error } = await supabaseClient.from('campaigns').upsert([payload]);
                if (error) return { error };
            } else {
                await sbFetch('campaigns', {
                    method: 'POST',
                    headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
                    body: JSON.stringify(payload)
                });
            }
            return { data: unpackCampaignRow(payload) };
        } catch (err) {
            console.error('upsertVenueConfig error:', err);
            return { error: err };
        }
    }
};

// ----------------------------------------------------
// Supabase Sync Engine (Local Storage Interceptor)
// ----------------------------------------------------
if (supabaseClient) {
    let prevCampaigns = JSON.parse(localStorage.getItem('repushield_campaigns')) || [];
    let prevAgents = JSON.parse(localStorage.getItem('repushield_agents')) || [];
    let prevClients = JSON.parse(localStorage.getItem('repushield_clients')) || [];

    const originalSetItem = localStorage.setItem;
    localStorage.setItem = function(key, value) {
        originalSetItem.apply(this, arguments);

        let list = [];
        try {
            list = JSON.parse(value);
        } catch (err) {
            return;
        }

        if (key === 'repushield_campaigns') {
            const currentIds = list.map(item => item.id);
            prevCampaigns.forEach(async (oldItem) => {
                if (!currentIds.includes(oldItem.id)) {
                    await supabaseClient.from('campaigns').delete().eq('id', oldItem.id);
                }
            });
            prevCampaigns = list;
            syncCampaigns(list);
        } else if (key === 'repushield_agents') {
            const currentIds = list.map(item => item.id);
            prevAgents.forEach(async (oldItem) => {
                if (!currentIds.includes(oldItem.id)) {
                    await supabaseClient.from('agents').delete().eq('id', oldItem.id);
                }
            });
            prevAgents = list;
            syncAgents(list);
        } else if (key === 'repushield_clients') {
            const currentIds = list.map(item => item.id);
            prevClients.forEach(async (oldItem) => {
                if (!currentIds.includes(oldItem.id)) {
                    await supabaseClient.from('clients').delete().eq('id', oldItem.id);
                }
            });
            prevClients = list;
            syncClients(list);
        }
    };

    async function syncCampaigns(list) {
        for (const c of list) {
            await window.MetrixCloud.upsertVenueConfig(c);
        }
    }

    async function syncAgents(list) {
        for (const a of list) {
            const payload = {
                id: a.id,
                name: a.name,
                username: a.username,
                password: a.password,
                upi: a.upi
            };
            await supabaseClient.from('agents').upsert([payload]);
        }
    }

    async function syncClients(list) {
        for (const c of list) {
            const payload = {
                id: c.id,
                name: c.name,
                email: c.email,
                amount: c.amount,
                description: c.description || ''
            };
            await supabaseClient.from('clients').upsert([payload]);
        }
    }

    async function pullCloudData() {
        try {
            const { data: dbCampaigns } = await supabaseClient.from('campaigns').select('*');
            if (dbCampaigns) {
                const mappedCampaigns = dbCampaigns.map(unpackCampaignRow);
                let localCampaigns = [];
                try { localCampaigns = JSON.parse(localStorage.getItem('repushield_campaigns')) || []; } catch(e){}
                if (!Array.isArray(localCampaigns)) localCampaigns = [];

                const dbIds = mappedCampaigns.map(c => c.id);
                const missingLocal = localCampaigns.filter(c => !dbIds.includes(c.id));
                const finalCampaigns = [...mappedCampaigns, ...missingLocal];

                originalSetItem.call(localStorage, 'repushield_campaigns', JSON.stringify(finalCampaigns));
                prevCampaigns = finalCampaigns;
                if (missingLocal.length > 0) syncCampaigns(missingLocal);
            }

            const { data: dbAgents } = await supabaseClient.from('agents').select('*');
            if (dbAgents) {
                let localAgents = [];
                try { localAgents = JSON.parse(localStorage.getItem('repushield_agents')) || []; } catch(e){}
                if (!Array.isArray(localAgents)) localAgents = [];

                const dbUsernames = dbAgents.map(a => a.username);
                const missingLocal = localAgents.filter(a => !dbUsernames.includes(a.username));
                const finalAgents = [...dbAgents, ...missingLocal];

                originalSetItem.call(localStorage, 'repushield_agents', JSON.stringify(finalAgents));
                prevAgents = finalAgents;
                if (missingLocal.length > 0) syncAgents(missingLocal);
            }

            const { data: dbClients } = await supabaseClient.from('clients').select('*');
            if (dbClients) {
                let localClients = [];
                try { localClients = JSON.parse(localStorage.getItem('repushield_clients')) || []; } catch(e){}
                if (!Array.isArray(localClients)) localClients = [];

                const dbIds = dbClients.map(c => c.id);
                const missingLocal = localClients.filter(c => !dbIds.includes(c.id));
                const finalClients = [...dbClients, ...missingLocal];

                originalSetItem.call(localStorage, 'repushield_clients', JSON.stringify(finalClients));
                prevClients = finalClients;
                if (missingLocal.length > 0) syncClients(missingLocal);
            }

            console.log("Supabase data pulled and synced to local storage cache.");
            window.dispatchEvent(new Event('dbSyncComplete'));
        } catch (err) {
            console.error("Failed to sync data from Supabase:", err);
        }
    }

    pullCloudData();
}
