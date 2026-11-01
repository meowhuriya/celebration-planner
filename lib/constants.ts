/**
 * Global Application Constants
 * Centralizes magic numbers, limits, physics parameters, and accessibility thresholds.
 */

/* ── Rate Limiting & HTTP API ── */
export const RATE_LIMIT_CAPACITY = 10;
export const RATE_LIMIT_REFILL_RATE = 2; // tokens per second
export const RATE_LIMIT_RETRY_AFTER_SECONDS = 60;
export const MAX_API_PAYLOAD_BYTES = 16384; // 16 KB payload cap

/* ── AI Service Timeouts & Thresholds ── */
export const AI_REQUEST_TIMEOUT_MS = 25000; // 25s timeout
export const AI_MAX_RETRIES = 1;

/* ── Venue Designer & SAT Clearance ── */
export const CLEARANCE_DISTANCE_METERS = 0.9;
export const PIXELS_PER_METER = 40;
export const DEFAULT_ROOM_WIDTH_METERS = 20;
export const DEFAULT_ROOM_LENGTH_METERS = 30;
export const MAX_UNDO_STACK_SIZE = 50;
export const GRID_SNAP_DEFAULT_METERS = 0.5;

/* ── Seating Engine ── */
export const DEFAULT_SEATS_PER_TABLE = 8;
export const ALLOWED_SEATS_PER_TABLE = [6, 8, 10, 12] as const;
export const MIN_TABLE_CHAIR_RADIUS_PX = 44;

/* ── Verlet Physics & Animations ── */
export const ROPE_POINT_COUNT = 7;
export const ROPE_GRAVITY = 0.35;
export const ROPE_DAMPING = 0.98;
export const ROPE_STIFFNESS_ITERATIONS = 5;

/* ── Card Studio Dimensions & Bounds ── */
export const DEFAULT_CARD_WIDTH_PX = 600;
export const DEFAULT_CARD_HEIGHT_PX = 800;
export const MAX_CANVAS_ZOOM = 2.0;
export const MIN_CANVAS_ZOOM = 0.5;

/* ── Accessibility & Typography (WCAG 2.1 AA) ── */
export const MIN_CONTRAST_RATIO_AA = 4.5;
export const MIN_CONTRAST_RATIO_AAA = 7.0;

/* ── RSVP Compression & Fallback ── */
export const DEFLATE_TIMEOUT_MS = 200;
export const MAX_RSVP_NOTE_LENGTH = 200;
export const MAX_PARTY_SIZE = 20;
export const MIN_PARTY_SIZE = 1;
