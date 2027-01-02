import { renderHtml } from "./html.js";

const SLUG_CHARS = "abcdefghjkmnpqrstuvwxyz23456789";
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function randomString(alphabet, length) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeText(str = "") {
  return String(str)
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .toLowerCase();
}

function getUnlockInfo(env) {
  const unlockIso = env.UNLOCK_AT_ISO || "2027-02-08T17:38:00+02:00";
  const unlockMs = Date.parse(unlockIso);
  const serverNow = Date.now();
  const isDemoUnlocked = String(env.DEMO_UNLOCK || "0") === "1";
  return {
    unlockAtIso: unlockIso,
    unlockAtMs: unlockMs,
    serverNow,
    isUnlocked: isDemoUnlocked || serverNow >= unlockMs,
    isDemoUnlocked,
  };
}

function getBearerToken(request) {
  const auth = request.headers.get("Authorization") || "";
  if (auth.startsWith("Bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}

async function checkRateLimit(db, ip, action, maxCount, windowMs) {
  const now = Date.now();
  const rateKey = `${action}:${ip}`;
  const row = await db
    .prepare("SELECT count, window_start FROM rate_limits WHERE rate_key = ?")
    .bind(rateKey)
    .first();

  if (!row || now - row.window_start > windowMs) {
    await db
      .prepare(
        "INSERT OR REPLACE INTO rate_limits (rate_key, count, window_start) VALUES (?, 1, ?)"
      )
      .bind(rateKey, now)
      .run();
    return true;
  }

  if (row.count >= maxCount) {
    return false;
  }

  await db
    .prepare("UPDATE rate_limits SET count = count + 1 WHERE rate_key = ?")
    .bind(rateKey)
    .run();
  return true;
}

async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function cleanChoice(val, allowed, fallback = "") {
  const v = String(val || "").trim();
  return allowed.includes(v) ? v : fallback;
}

const ALLOWED_MODES = ["both", "lantern", "iftar"];
const ALLOWED_SHAPES = ["فانوس صاج ملوّن", "فانوس خشب أرابيسك", "فانوس هلال", "فانوس صاج قديم بشمعة"];
const ALLOWED_GLOWS = ["ذهبي دافئ", "أخضر زمردي", "أزرق نيلي", "أحمر خيامية"];
const ALLOWED_DRINKS = [
  "عصير كوكتيل مصري",
  "سوبيا",
  "قمر الدين",
  "تمر هندي",
  "كركديه",
  "عرقسوس",
];
const ALLOWED_DISHES = ["كنافة", "قطايف", "خشاف وبلح سيوي", "محشي", "بط", "رقاق باللحمة", "بسبوسة", "بقلاوة", "أم علي", "بلح الشام", "لقمة القاضي", "مهلبية", "غريبة", "بلح سيوي", "بلح زغلول", "رطب سماني", "بلح أمهات", "بلح برتمودا", "تمر مجدول"];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";

    try {
      // Basic CORS preflight if ever needed
      if (method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }

      // Health / config
      if (path === "/api/config" && method === "GET") {
        const unlock = getUnlockInfo(env);
        return json({
          siteName: env.SITE_NAME || "فانوسك",
          tagline: env.TAGLINE || "علّقلي فانوس",
          siteUrl: env.SITE_URL || url.origin,
          ...unlock,
        });
      }

      // Create balcony
      if (path === "/api/balconies" && method === "POST") {
        const allowed = await checkRateLimit(env.DB, ip, "create_balcony", 10, 60 * 60 * 1000);
        if (!allowed) {
          return json({ error: "عملت بلكونات كتير في وقت قصير، جرّب تاني بعد شوية." }, 429);
        }

        const body = await readJsonBody(request);
        const ownerName = String(body?.ownerName || "").trim().slice(0, 32);
        const scenePref = cleanChoice(body?.scenePref, ["balcony", "iftar"], "balcony");

        if (ownerName.length < 2) {
          return json({ error: "اكتب اسم واضح (حرفين على الأقل)." }, 400);
        }

        let slug = "";
        for (let i = 0; i < 6; i++) {
          const candidate = randomString(SLUG_CHARS, 7);
          const exists = await env.DB
            .prepare("SELECT id FROM balconies WHERE slug = ?")
            .bind(candidate)
            .first();
          if (!exists) {
            slug = candidate;
            break;
          }
        }
        if (!slug) {
          return json({ error: "حصلت مشكلة في إنشاء الرابط، جرّب تاني." }, 500);
        }

        const salt = randomString(CODE_CHARS, 16);
        const ownerToken = randomString(SLUG_CHARS + CODE_CHARS, 36);
        const backupCode = `FNS-${randomString(CODE_CHARS, 4)}-${randomString(CODE_CHARS, 4)}`;

        const ownerTokenHash = await sha256Hex(`${salt}:${ownerToken}`);
        const recoveryCodeHash = await sha256Hex(`${salt}:${backupCode.toUpperCase()}`);
        const now = Date.now();

        await env.DB
          .prepare(
            `INSERT INTO balconies
             (slug, owner_name, scene_pref, owner_token_hash, recovery_code_hash, salt, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(slug, ownerName, scenePref, ownerTokenHash, recoveryCodeHash, salt, now, now)
          .run();

        const baseUrl = (env.SITE_URL || url.origin).replace(/\/$/, "");
        return json(
          {
            slug,
            ownerName,
            scenePref,
            ownerToken,
            backupCode,
            shareUrl: `${baseUrl}/h/${slug}`,
            magicUrl: `${baseUrl}/h/${slug}#owner=${ownerToken}`,
          },
          201
        );
      }

      // Match /api/balconies/:slug...
      const balconyMatch = path.match(/^\/api\/balconies\/([a-z0-9]{5,12})(\/.*)?$/);
      if (balconyMatch) {
        const slug = balconyMatch[1];
        const sub = balconyMatch[2] || "";

        const balcony = await env.DB
          .prepare("SELECT * FROM balconies WHERE slug = ?")
          .bind(slug)
          .first();

        if (!balcony) {
          return json({ error: "البلكونة دي مش موجودة أو اتحذفت." }, 404);
        }

        const token = getBearerToken(request);
        const isOwner =
          token.length > 10 &&
          (await sha256Hex(`${balcony.salt}:${token}`)) === balcony.owner_token_hash;

        // GET /api/balconies/:slug
        if (sub === "" && method === "GET") {
          const unlock = getUnlockInfo(env);
          const { results } = await env.DB
            .prepare(
              `SELECT id, mode, lantern_shape, lantern_glow, drink, dish, visitor_id, sender_name, message, created_at
               FROM gifts
               WHERE balcony_id = ? AND is_deleted = 0
               ORDER BY created_at DESC
               LIMIT 250`
            )
            .bind(balcony.id)
            .all();

          const me = url.searchParams.get("v") || "";
          if (!isOwner && url.searchParams.get("visit") === "1") {
            await env.DB.prepare("UPDATE balconies SET views = views + 1 WHERE id = ?").bind(balcony.id).run();
          }
          const gifts = (results || []).map((g) => ({
            id: g.id,
            mine: !!me && g.visitor_id === me,
            mode: g.mode,
            lanternShape: g.lantern_shape,
            lanternGlow: g.lantern_glow,
            drink: g.drink,
            dish: g.dish,
            senderName: g.sender_name,
            createdAt: g.created_at,
            // القفل الحقيقي من السيرفر — الرسالة لا تُرسل أصلاً قبل موعد الفتح!
            message: unlock.isUnlocked ? g.message : null,
            locked: !unlock.isUnlocked,
          }));

          return json({
            slug: balcony.slug,
            ownerName: balcony.owner_name,
            scenePref: balcony.scene_pref,
            design: balcony.design,
            views: isOwner ? balcony.views : undefined,
            hasPassword: !!balcony.password_hash,
            isOwner,
            giftsCount: gifts.length,
            gifts,
            ...unlock,
          });
        }

        // POST /api/balconies/:slug/gifts
        if (sub === "/gifts" && method === "POST") {
          const allowed = await checkRateLimit(env.DB, ip, `gift_${slug}`, 15, 60 * 60 * 1000);
          if (!allowed) {
            return json({ error: "وصلت للحد المسموح من الإرسال مؤقتاً، جرّب بعد شوية." }, 429);
          }

          const body = await readJsonBody(request);
          const mode = balcony.scene_pref === "iftar" ? "iftar" : "lantern";
          const visitorId = String(body?.visitorId || "");
          if (!/^[a-z0-9-]{8,40}$/.test(visitorId)) {
            return json({ error: "حدّث الصفحة وجرّب تاني." }, 400);
          }
          const sent = await env.DB.prepare("SELECT id FROM gifts WHERE balcony_id = ? AND visitor_id = ?").bind(balcony.id, visitorId).first();
          if (sent) {
            return json({ error: "إنت بعت هديتك هنا قبل كده، هدية واحدة لكل زائر." }, 409);
          }
          const lanternShape =
            mode === "iftar" ? "" : cleanChoice(body?.lanternShape, ALLOWED_SHAPES, ALLOWED_SHAPES[0]);
          const lanternGlow =
            mode === "iftar" ? "" : cleanChoice(body?.lanternGlow, ALLOWED_GLOWS, ALLOWED_GLOWS[0]);
          const drink =
            mode === "lantern" ? "" : cleanChoice(body?.drink, ALLOWED_DRINKS, ALLOWED_DRINKS[0]);
          const dish =
            mode === "lantern" ? "" : cleanChoice(body?.dish, ALLOWED_DISHES, ALLOWED_DISHES[0]);
          const senderName = String(body?.senderName || "").trim().slice(0, 32);
          const message = String(body?.message || "").trim().slice(0, 400);

          if (senderName.length < 2) {
            return json({ error: "اكتب اسمك الأول (حرفين على الأقل)." }, 400);
          }
          if (message.length < 3) {
            return json({ error: "اكتب دعوة أو تهنئة قصيرة على الأقل." }, 400);
          }

          const now = Date.now();
          const res = await env.DB
            .prepare(
              `INSERT INTO gifts
               (balcony_id, mode, lantern_shape, lantern_glow, drink, dish, sender_name, message, created_at, visitor_id)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            )
            .bind(balcony.id, mode, lanternShape, lanternGlow, drink, dish, senderName, message, now, visitorId)
            .run();

          return json({ ok: true, id: res.meta?.last_row_id }, 201);
        }

        // DELETE /api/balconies/:slug/gifts/:giftId
        const delMatch = sub.match(/^\/gifts\/(\d+)$/);
        if (delMatch && method === "DELETE") {
          const me = url.searchParams.get("v") || "";
          // the owner removes any gift; a sender removes only their own and may send again
          const done = await env.DB
            .prepare("UPDATE gifts SET is_deleted = 1, visitor_id = NULL WHERE id = ? AND balcony_id = ? AND (? = 1 OR visitor_id = ?)")
            .bind(Number(delMatch[1]), balcony.id, isOwner ? 1 : 0, me || "-")
            .run();
          if (!done.meta.changes) {
            return json({ error: "تقدر تحذف رسالتك إنت بس." }, 403);
          }
          return json({ ok: true });
        }

        // POST /api/balconies/:slug/gifts/:giftId/report
        const repMatch = sub.match(/^\/gifts\/(\d+)\/report$/);
        if (repMatch && method === "POST") {
          const allowed = await checkRateLimit(env.DB, ip, "report", 20, 60 * 60 * 1000);
          if (!allowed) {
            return json({ error: "تم استلام بلاغات كتير، شكراً لحرصك." }, 429);
          }
          const giftId = Number(repMatch[1]);
          await env.DB
            .prepare("UPDATE gifts SET report_count = report_count + 1 WHERE id = ? AND balcony_id = ?")
            .bind(giftId, balcony.id)
            .run();
          return json({ ok: true });
        }

        // PATCH /api/balconies/:slug/settings (owner)
        if (sub === "/settings" && method === "PATCH") {
          if (!isOwner) {
            return json({ error: "محتاج تكون داخل كصاحب البلكونة." }, 403);
          }
          const body = await readJsonBody(request);
          const ownerName = body?.ownerName
            ? String(body.ownerName).trim().slice(0, 32)
            : balcony.owner_name;
          const scenePref = cleanChoice(body?.scenePref, ["balcony", "iftar"], balcony.scene_pref);
          if (/^[0-3],[0-3],[0-3](,[0-3](,[0-9]{1,2})?)?$/.test(String(body?.design))) {
            await env.DB.prepare("UPDATE balconies SET design = ? WHERE id = ?").bind(String(body.design), balcony.id).run();
          }
          await env.DB
            .prepare("UPDATE balconies SET owner_name = ?, scene_pref = ?, updated_at = ? WHERE id = ?")
            .bind(ownerName || balcony.owner_name, scenePref, Date.now(), balcony.id)
            .run();
          return json({ ok: true, ownerName: ownerName || balcony.owner_name, scenePref });
        }

        // POST /api/balconies/:slug/password (owner)
        if (sub === "/password" && method === "POST") {
          if (!isOwner) {
            return json({ error: "محتاج تكون داخل كصاحب البلكونة." }, 403);
          }
          const body = await readJsonBody(request);
          const password = String(body?.password || "");
          if (password.length < 6) {
            return json({ error: "كلمة السر لازم تكون 6 خانات على الأقل." }, 400);
          }
          const pwHash = await sha256Hex(`${balcony.salt}:${password}`);
          await env.DB
            .prepare("UPDATE balconies SET password_hash = ?, updated_at = ? WHERE id = ?")
            .bind(pwHash, Date.now(), balcony.id)
            .run();
          return json({ ok: true });
        }

        // POST /api/balconies/:slug/login (password OR backup code)
        if (sub === "/login" && method === "POST") {
          const allowed = await checkRateLimit(env.DB, ip, `login_${slug}`, 12, 15 * 60 * 1000);
          if (!allowed) {
            return json({ error: "محاولات دخول كتير، استنى 15 دقيقة وجرّب تاني." }, 429);
          }
          const body = await readJsonBody(request);
          const secret = String(body?.secret || "").trim();
          if (!secret) {
            return json({ error: "اكتب كلمة السر أو الرمز الاحتياطي." }, 400);
          }
          const pwMatch =
            balcony.password_hash &&
            (await sha256Hex(`${balcony.salt}:${secret}`)) === balcony.password_hash;
          const codeMatch =
            (await sha256Hex(`${balcony.salt}:${secret.toUpperCase()}`)) ===
            balcony.recovery_code_hash;

          if (!pwMatch && !codeMatch) {
            return json({ error: "كلمة السر أو الرمز الاحتياطي غير صحيح." }, 401);
          }

          // Issue fresh owner token
          const newOwnerToken = randomString(SLUG_CHARS + CODE_CHARS, 36);
          const newHash = await sha256Hex(`${balcony.salt}:${newOwnerToken}`);
          await env.DB
            .prepare("UPDATE balconies SET owner_token_hash = ?, updated_at = ? WHERE id = ?")
            .bind(newHash, Date.now(), balcony.id)
            .run();

          return json({ ok: true, ownerToken: newOwnerToken });
        }

        // POST /api/balconies/:slug/recovery/start (2-friend recovery)
        if (sub === "/recovery/start" && method === "POST") {
          return json({ error: "الاسترجاع بالأصحاب متوقف مؤقتاً، استخدم الرمز الاحتياطي." }, 403);
          const allowed = await checkRateLimit(env.DB, ip, `rec_${slug}`, 5, 60 * 60 * 1000);
          if (!allowed) {
            return json({ error: "وصلت للحد المسموح لطلبات الاسترجاع." }, 429);
          }
          const reqToken = randomString(SLUG_CHARS + CODE_CHARS, 24);
          const now = Date.now();
          const expiresAt = now + 24 * 60 * 60 * 1000;
          await env.DB
            .prepare(
              "INSERT INTO recovery_requests (balcony_id, request_token, status, expires_at, created_at) VALUES (?, ?, 'pending', ?, ?)"
            )
            .bind(balcony.id, reqToken, expiresAt, now)
            .run();

          const baseUrl = (env.SITE_URL || url.origin).replace(/\/$/, "");
          return json({
            ok: true,
            requestToken: reqToken,
            confirmUrl: `${baseUrl}/h/${slug}?recover=${reqToken}`,
          });
        }

        // DELETE /api/balconies/:slug (owner delete balcony)
        if (sub === "" && method === "DELETE") {
          if (!isOwner) {
            return json({ error: "صاحب البلكونة فقط يقدر يحذفها." }, 403);
          }
          await env.DB.prepare("DELETE FROM balconies WHERE id = ?").bind(balcony.id).run();
          return json({ ok: true });
        }
      }

      // POST /api/recovery/:token/confirm (friend confirms identity)
      const recMatch = path.match(/^\/api\/recovery\/([A-Za-z0-9]{16,40})\/confirm$/);
      if (recMatch && method === "POST") {
        return json({ error: "الاسترجاع بالأصحاب متوقف مؤقتاً، استخدم الرمز الاحتياطي." }, 403);
        const reqToken = recMatch[1];
        const rec = await env.DB
          .prepare("SELECT * FROM recovery_requests WHERE request_token = ?")
          .bind(reqToken)
          .first();

        if (!rec || rec.status !== "pending" || Date.now() > rec.expires_at) {
          return json({ error: "رابط الاسترجاع منتهي أو غير صالح." }, 404);
        }

        const body = await readJsonBody(request);
        const senderNorm = normalizeText(body?.senderName || "");
        const msgNorm = normalizeText(body?.message || "");
        if (senderNorm.length < 2 || msgNorm.length < 3) {
          return json({ error: "اكتب اسمك والرسالة اللي كتبتها لصاحب البلكونة." }, 400);
        }

        const { results: gifts } = await env.DB
          .prepare("SELECT id, sender_name, message FROM gifts WHERE balcony_id = ? AND is_deleted = 0")
          .bind(rec.balcony_id)
          .all();

        const matched = (gifts || []).find(
          (g) =>
            normalizeText(g.sender_name) === senderNorm &&
            normalizeText(g.message).includes(msgNorm.slice(0, 12))
        );

        if (!matched) {
          return json({ error: "البيانات مش مطابقة لرسالة موجودة في البلكونة دي." }, 400);
        }

        await env.DB
          .prepare(
            "INSERT OR IGNORE INTO recovery_confirmations (request_id, matched_gift_id, created_at) VALUES (?, ?, ?)"
          )
          .bind(rec.id, matched.id, Date.now())
          .run();

        const countRow = await env.DB
          .prepare("SELECT COUNT(*) AS cnt FROM recovery_confirmations WHERE request_id = ?")
          .bind(rec.id)
          .first();

        const confirmed = Number(countRow?.cnt || 0);
        if (confirmed >= 2) {
          const balcony = await env.DB
            .prepare("SELECT * FROM balconies WHERE id = ?")
            .bind(rec.balcony_id)
            .first();
          const newBackupCode = `FNS-${randomString(CODE_CHARS, 4)}-${randomString(CODE_CHARS, 4)}`;
          const newCodeHash = await sha256Hex(`${balcony.salt}:${newBackupCode}`);
          await env.DB
            .prepare("UPDATE recovery_requests SET status = 'approved' WHERE id = ?")
            .bind(rec.id)
            .run();
          await env.DB
            .prepare("UPDATE balconies SET recovery_code_hash = ?, updated_at = ? WHERE id = ?")
            .bind(newCodeHash, Date.now(), balcony.id)
            .run();
          return json({
            ok: true,
            confirmed,
            approved: true,
            newBackupCode,
            message: "تم تأكيد هويتك من صديقين! انسخ الرمز الاحتياطي الجديد وادخل بيه.",
          });
        }

        return json({
          ok: true,
          confirmed,
          approved: false,
          message: `تمام، تم تسجيل تأكيدك (${confirmed} من 2). باقي تأكيد واحد من صديق تاني.`,
        });
      }

      // Dynamic HTML routes (/ and /h/:slug)
      let pageMeta = {
        title: `${env.SITE_NAME || "فانوسك"} — ${env.TAGLINE || "علّقلي فانوس"}`,
        description:
          "افتح بلكونتك وسفرتك الرمضانية وخلي صحابك يعلّقوا فوانيس ويحطوا كوكتيل ودعوات حلوة تفضل مقفولة لحد مدفع أول يوم رمضان.",
        slug: "",
        url: env.SITE_URL || url.origin,
      };

      const pageSlugMatch = path.match(/^\/h\/([a-z0-9]{5,12})$/);
      if (pageSlugMatch) {
        const slug = pageSlugMatch[1];
        const row = await env.DB
          .prepare("SELECT owner_name FROM balconies WHERE slug = ?")
          .bind(slug)
          .first();
        if (row) {
          const safeOwner = escapeHtml(row.owner_name);
          pageMeta = {
            title: `علّقلي فانوس في بلكونة ${safeOwner} | فانوسك`,
            description: `سيب دعوة حلوة أو فانوس أو عصير كوكتيل لـ ${safeOwner}.. هتفضل مقفولة لحد مدفع أول يوم رمضان ✨`,
            slug,
            url: `${(env.SITE_URL || url.origin).replace(/\/$/, "")}/h/${slug}`,
          };
        }
      }

      if (method === "GET" && (path === "/" || pageSlugMatch)) {
        return new Response(renderHtml(pageMeta), {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=60",
          },
        });
      }

      return json({ error: "الصفحة غير موجودة" }, 404);
    } catch (err) {
      return json(
        { error: "حصل خطأ غير متوقع في السيرفر، تأكد من ربط قاعدة بيانات D1 وتشغيل schema.sql." },
        500
      );
    }
  },
};
