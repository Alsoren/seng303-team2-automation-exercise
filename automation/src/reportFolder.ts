/** Every run gets its own report folder, so three runs in a row do not overwrite each other. */
export function reportFolder(pack: string): string {
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  const date = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
  return `reports/${pack}_${date}_${two(now.getHours())}-${two(now.getMinutes())}-${two(now.getSeconds())}`;
}
