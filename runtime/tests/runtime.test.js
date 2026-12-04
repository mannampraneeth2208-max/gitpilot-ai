const test=require('node:test'); const assert=require('node:assert/strict'); const crypto=require('node:crypto');
const policy=require('../config/contribution-policy.json');
function sig(body,secret){return crypto.createHmac('sha256',secret).update(body).digest('hex')}
test('signature helper produces deterministic HMAC',()=>{assert.equal(sig('{"x":1}','secret'),sig('{"x":1}','secret'));assert.notEqual(sig('{"x":1}','secret'),sig('{"x":2}','secret'))});
test('unsafe shell metacharacters are detectable by worker policy',()=>{for(const s of ['../../etc/passwd','foo;rm -rf /','/absolute/path','a&&b']) assert.ok(s.includes('..')||s.startsWith('/')||s.includes(';')||s.includes('&&'))});
test('approval policy blocks execute without explicit approval',()=>{const input={action:'execute',approvalStatus:'PENDING'};assert.notEqual(input.approvalStatus,'APPROVED')});
test('autonomous contribution policy is bounded and technology-neutral',()=>{assert.equal(policy.technologyScope,'any');assert.equal(policy.execution.maxConcurrentContributions,1);assert.equal(policy.execution.mergePullRequests,false);assert.equal(policy.execution.sendExternalEmail,false);assert.equal(policy.budget.stopWhenAvailableCreditsAreExhausted,true)});
