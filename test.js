const assert=require('node:assert')
const vm=require('node:vm')
const ctx={}
vm.runInNewContext(require('fs').readFileSync('brief.js','utf8'),ctx)
const track={seconds:66,bpm:90,key:'G major',energy:[-1,0,-2,-3,-4,-5,-6,-7]}
for(const source of ['unknown','song','instrumental','wordless']){
 for(const target of ['same','song','instrumental','wordless']){
  const o={source,target,language:'法文',idea:'月光'}
  const output=ctx.makeBrief(track,o,[0,1,2,3,4])
  assert(output.includes('月光')&&output.includes('90')&&output.includes('反向敘事'))
  const type=target==='same'?source:target
  assert.equal(output.includes('法文'),['song','unknown'].includes(type))
  assert.equal(output.includes('Instrumental 開啟'),['instrumental','unknown'].includes(type))
  assert.equal(output.includes('只用無詞'),['wordless','unknown'].includes(type))
 }
}
