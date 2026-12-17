/**
 * "Show code" should be ready to copy: no test helpers, and only the imports
 * the example uses.
 */
export function cleanCode(code: string) {
  const lines = code.replaceAll("fn()", "() => {}").split("\n")
  const isImport = (line: string) => /^import \{.+\} from /.test(line)
  const body = lines.filter((line) => !isImport(line)).join("\n")
  const imports = lines.filter(isImport).flatMap((line) => {
    const [, names, from] = line.match(/^import \{(.+)\} (from .+)$/)!
    const used = names.split(",").map((n) => n.trim()).filter((n) => new RegExp(`\\b${n}\\b`).test(body))
    return used.length ? [`import { ${used.join(", ")} } ${from}`] : []
  })
  return [...imports, body].join("\n")
}
