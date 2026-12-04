# Per-chapter answer-letter balancing. Questions with picture options or letter mentions keep their letter;
# the others take the least-used letter in their chapter (seeded tie-break, no two in a row where possible).
import re,json,sys,random
f=sys.argv[1]; s=open(f).read()
start=s.index('export const C'); body=s[start:]
chs=[(int(m.group(1)),m.start()) for m in re.finditer(r'\n  (\d+): \[', body)]
def chapter(pos): return max(c for c,p in chs if p<=pos)
LET=re.compile(r'option [a-d]\b|Option [a-d]\b|\([a-d]\)|answer is [a-d]\b')
FIX=re.compile(r'^(Cannot|All of|None of|For every|It depends|Both|Neither)')
per={}
for m in re.finditer(r'\n    \{\n.*?\n    \},', body, re.S):
  a,b=m.span(); blk=body[a:b]
  om=re.search(r'\n      options: (\[.*?\]), answer: (\d),',blk)
  am=re.search(r'answer: (\d)',blk)
  movable=bool(om) and 'optHtml' not in blk and not LET.search(blk)
  opts=json.loads(om.group(1)) if movable else None
  if movable and len(opts)!=4: movable=False
  per.setdefault(chapter(a),[]).append((a,b,movable,opts,int(am.group(1))))
rep={}; seqs={}
for ch,qs in per.items():
  rnd=random.Random(900+ch); cnt=[0]*4
  for q in qs:
    if not q[2]: cnt[q[4]]+=1
  prev=None; seq=[]
  for a,b,mov,opts,ans in qs:
    if not mov: seq.append(ans); prev=ans; continue
    fixed=FIX.match(opts[-1]) is not None
    if fixed and ans==3: t=3
    else:
      allowed=[0,1,2] if fixed else [0,1,2,3]
      lo=min(cnt[i] for i in allowed)
      ch_=[i for i in allowed if cnt[i]==lo and i!=prev] or [i for i in allowed if cnt[i]==lo]
      t=rnd.choice(ch_)
    corr=opts[ans]; rest=[o for i,o in enumerate(opts) if i!=ans]
    if fixed and t!=3: tail=rest.pop(); rest.insert(t,corr); o=rest+[tail]
    elif fixed: o=opts[:]
    else: rest.insert(t,corr); o=rest
    assert len(o)==4 and o[t]==corr and sorted(o)==sorted(opts)
    rep[(a,b)]=(o,t); cnt[t]+=1; seq.append(t); prev=t
  seqs[ch]=(seq,cnt)
new=[];last=0
for (a,b),(o,t) in sorted(rep.items()):
  blk=body[a:b]
  nb=re.sub(r'\n      options: \[.*?\], answer: \d,', lambda m:'\n      options: '+json.dumps(o,ensure_ascii=False)+', answer: '+str(t)+',', blk,count=1)
  new.append(body[last:a]); new.append(nb); last=b
new.append(body[last:])
open(f,'w').write(s[:start]+''.join(new))
for ch in sorted(seqs): print(ch,''.join('abcd'[x] for x in seqs[ch][0]),seqs[ch][1])
