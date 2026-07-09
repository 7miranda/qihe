// APP 工具函数

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function classNames(...args: (string | undefined | null | false)[]): string {
  return args.filter(Boolean).join(' ');
}
