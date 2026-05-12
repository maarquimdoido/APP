export function formatMonthLabel(date: string) {
  return new Intl.DateTimeFormat("pt-PT", {
    month: "short",
    day: "2-digit",
  }).format(new Date(date));
}

export function formatFullDate(date: string) {
  return new Intl.DateTimeFormat("pt-PT", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}
