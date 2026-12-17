/**
 * Online booking engine switch.
 * false → no date pickers, prices, checkout or "manage booking"; every booking goes through
 * WhatsApp. The engine code stays in the repository (planned from March 2027): set to true to
 * bring it back.
 */
export const bookingEngineEnabled: boolean = false;

/**
 * Web forms (contact, partners) store leads in the database. In production without a persistent
 * database (DATABASE_URL) the messages would be lost, so the forms are replaced by WhatsApp.
 */
export const leadFormsEnabled: boolean = process.env.APP_ENV !== "production" || Boolean(process.env.DATABASE_URL);
