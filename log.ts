export function tag(name: string): string {
  return "[" + name + "]";
}

export function chars(n: number): string {
  return n + (n === 1 ? " character" : " characters");
}

export function quote(text: string): string {
  return '"' + text + '"';
}
