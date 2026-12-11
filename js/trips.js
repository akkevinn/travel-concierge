/* =====================================================================
   TRIP REGISTRY
   Every journey on the dashboard, newest first. Bangkok's data lives in
   data.js as plain globals (TRIP, DAYS, ...); later trips are bundled
   objects (data-taiwan.js). app.js opens the trip named by ?trip=<slug>,
   defaulting to Bangkok so older links keep working.
   ===================================================================== */
const TRIP_REGISTRY = [
  TAIWAN,
  { TRIP, DAYS, FOOD_HIGHLIGHTS, TIPS, PACKING },
];
const DEFAULT_TRIP = "bangkok";
