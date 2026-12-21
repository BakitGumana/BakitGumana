"""Render the decorative KYO snake over GitHub's seven-day contribution grid."""
import json, math, os, sys, urllib.request
from pathlib import Path

def calendar():
    query = """query($login:String!){user(login:$login){contributionsCollection{
      contributionCalendar{weeks{contributionDays{weekday contributionCount}}}}}}"""
    body = dict(query=query, variables={'login':os.environ['REPO_OWNER']})
    req = urllib.request.Request('https://api.github.com/graphql',json.dumps(body).encode(),
              {'Authorization':'Bearer '+os.environ['GITHUB_TOKEN'],'Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=30) as response:
        data=json.load(response)
    weeks=data['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
    if not weeks:
        raise ValueError('Missing calendar')
    return {(x,d['weekday']):d['contributionCount'] for x,w in enumerate(weeks[-53:])
            for d in w['contributionDays']}

def draw(values):
    colors=['#202c40','#304967','#35699d','#347cca','#4b9df2']
    out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 160" width="1080" height="160">',
         '<title>Kyo • blue wave snake over a contribution grid</title>',
         '<style>@keyframes glow{0%,100%{fill:#e0f9ff}6%{fill:#55c0ff}25%{fill:#147afa}70%{fill:#175399}92%{fill:#277fe2}}.wave{animation:glow 9s linear infinite}@media(prefers-reduced-motion:reduce){.wave{animation:none}}</style>',
         '<rect width="1080" height="160" rx="12" fill="#0d1117"/>']
    for x in range(53):
        center=3+2.28*math.cos((x+1)*math.pi/17)
        for y in range(7):
            n=values.get((x,y),0)
            color=colors[min(4,n.bit_length())]
            if n==0 and (x*3+y*7)%11<3:color='#26354c'
            distance=abs(y-center)
            attr=''
            if distance<=.56:
                color='#138dff' if abs(x-16)>3 else '#94deff'
                attr=f'class="wave" style="animation-delay:{(x-16)*9/53-9:.3f}s"'
            elif distance<1.2:
                color='#175bad' if n<2 else '#2789ec'
            out.append(f'<rect x="{12+x*20}" y="{12+y*20}" width="16" height="16" rx="2.7" fill="{color}" {attr}/>')
    return '\n'.join(out+['</svg>'])

if __name__=='__main__':
    preview='--preview' in sys.argv
    target=Path('assets/wave.svg' if preview else 'dist/activity.svg')
    target.parent.mkdir(exist_ok=True)
    target.write_text(draw({} if preview else calendar()),encoding='utf8')
