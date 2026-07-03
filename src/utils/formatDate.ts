export function formatDate(dateString: string): string {
  return dateString.replaceAll("-", "/");
}
