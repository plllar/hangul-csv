import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const html = readFileSync(new URL('./index.html', import.meta.url),'utf8')
const convert = Function(html.split('<script id="codec">')[1].split('</script>')[0]+';return convert')()
const encode = s => new TextEncoder().encode(s)
const sample = '상품,"가격,원"\r\n사과,1000\r\n'
assert.deepEqual(convert(encode(sample)).output,encode('\uFEFF'+sample))
assert.deepEqual(convert(encode('\uFEFF'+sample)).output,encode('\uFEFF'+sample))
const korean = Uint8Array.of(0xc7,0xd1,0xb1,0xdb)
assert.equal(convert(korean).value,'한글')
assert.throws(()=>convert(korean,'utf-8'))
assert.throws(()=>convert(Uint8Array.of(255)))
assert.throws(()=>convert(Uint8Array.of(0,65)))
assert.throws(()=>convert(encode('')))
assert.equal(convert(encode('a,b')).value,'a,b')
console.log('8 checks passed')
