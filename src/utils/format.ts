const timeZone = "Asia/Bangkok";

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  day: "numeric",
  month: "short",
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  hour: "2-digit",
  minute: "2-digit",
});
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const formatDay = (iso: string) => dayFormat.format(new Date(iso));
export const formatTime = (iso: string) => timeFormat.format(new Date(iso));
export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
export const formatDayTime = (iso: string) =>
  `${formatDay(iso)}, ${formatTime(iso)}`;

/** Shows the last 4 digits only: xxxxxx0040 */
export const maskAccount = (accountNumber: string) =>
  `xxxxxx${accountNumber.slice(-4)}`;
