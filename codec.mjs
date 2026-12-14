// MIT · Hangul CSV · https://github.com/plllar/hangul-csv
// Pass a Uint8Array and optionally 'auto', 'utf-8' or 'euc-kr'.
// Output includes the decoded value, encoding label, ambiguity flag and UTF-8 BOM bytes.
export function convert(bytes, mode='auto') {
  if (!(bytes instanceof Uint8Array)) throw TypeError('Expected Uint8Array')
  if (!['auto','utf-8','euc-kr'].includes(mode)) throw RangeError('Unsupported encoding')
  if (!bytes.length) throw Error('빈 파일입니다.')
  if (bytes.includes(0)) throw Error('바이너리 또는 UTF-16 파일은 지원하지 않습니다.')
  const bom = bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191
  if (bom && mode === 'auto') mode = 'utf-8'
  const labels = mode === 'auto' ? ['utf-8','euc-kr'] : [mode]
  for (const label of labels) {
    let value
    try { value = new TextDecoder(label,{fatal:true}).decode(bytes) }
    catch { continue }
    if (!value.trim()) throw Error('파일에 데이터가 없습니다.')
    let ambiguous = false
    if (mode === 'auto' && label === 'utf-8' && /[^\x00-\x7f]/.test(value)) {
      try { ambiguous = new TextDecoder('euc-kr',{fatal:true}).decode(bytes) !== value }
      catch { /* Only UTF-8 decoded successfully. */ }
    }
    return {value, ambiguous, label: label === 'utf-8' ? 'UTF-8' : 'CP949 / EUC-KR',
      output: new TextEncoder().encode('\uFEFF'+value)}
  }
  throw Error('읽을 수 없습니다. 원본 파일과 인코딩을 확인하세요.')
}
