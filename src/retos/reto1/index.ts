export function translatePossessed(message: string): string {
  return message
    .split(" ")
    .map((word: string) => word.split("").reverse().join(""))
    .join(" ")
    .trim();
}
