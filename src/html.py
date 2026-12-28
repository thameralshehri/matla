import re,os
s=open('/home/claude/matla3d/tpl.html').read();o='/home/claude/matla/'
assert s.count('[[')==s.count(']]')==len(re.findall(r'\[\[(?:(?!\]\]).)*?\|\|(?:(?!\]\]).)*?\]\]',s)),'pairs'
for i,(d,r) in enumerate((('',''),('en/','../'))):
    h=re.sub(r'\[\[((?:(?!\|\|).)*)\|\|((?:(?!\]\]).)*)\]\]',lambda m:m[i+1],s).replace('{r}',r)
    os.makedirs(o+d,exist_ok=True);open(o+d+'index.html','w').write(h)
    if i:print('arabic left:',[x for x in re.findall('[^<>"]*[\u0600-\u06ff][^<>"]*',h)])
