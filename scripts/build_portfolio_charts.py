"""Render portfolio evaluation figures from the published summary CSVs."""
from pathlib import Path
import csv
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties, fontManager
ROOT = Path(__file__).resolve().parents[1]
font_path = Path('C:/Windows/Fonts/malgun.ttf')
if font_path.exists():
    fontManager.addfont(str(font_path))
    font_name = FontProperties(fname=str(font_path)).get_name()
else:
    font_name = 'Noto Sans CJK KR'
plt.rcParams.update({'font.family': font_name, 'font.size': 14, 'axes.unicode_minus': False, 'svg.fonttype':'path', 'axes.spines.top':False,'axes.spines.right':False,'axes.spines.left':False,'axes.spines.bottom':False})
OUT=ROOT/'assets/images/projects/anexton'
OUT.mkdir(parents=True,exist_ok=True)
INK='#17382c'; MUTED='#53665d'; OLD='#95a59c'; NEW='#1e684d'
def save(fig,name):
    svg_path = OUT/(name+'.svg')
    fig.savefig(svg_path,bbox_inches='tight',facecolor='white')
    svg_path.write_text('\n'.join(line.rstrip() for line in svg_path.read_text(encoding='utf-8').splitlines())+'\n',encoding='utf-8')
    fig.savefig(OUT/(name+'.png'),bbox_inches='tight',facecolor='white',dpi=170)
    plt.close(fig)
def load(name):
    with (ROOT/'assets/data'/name).open(encoding='utf-8') as f:return list(csv.DictReader(f))
rows=load('one-routing-evaluation.csv');values=[int(r['outputs_with_fabricated_values']) for r in rows]
fig,ax=plt.subplots(figsize=(11.4,5.0));fig.subplots_adjust(left=.22,right=.88,top=.78,bottom=.12)
labels=['자체 GPU 단독','외부 모델 우선','하이브리드']
ax.barh(range(3),values,color=[OLD,'#648c7b',NEW],height=.48)
ax.set_yticks(range(3),labels,fontsize=16);ax.invert_yaxis();ax.set_xlim(0,23);ax.set_xticks([0,5,10,15,20]);ax.set_xlabel('근거 없는 값이 포함된 산출물 수 (건)',labelpad=12,color=MUTED);ax.tick_params(axis='both',length=0,pad=10);ax.grid(axis='x',color='#dce7e1');ax.set_axisbelow(True)
for i,(v,r) in enumerate(zip(values,rows)):ax.text(v+.35,i,f'{v}건 / 전달 {r["delivered_outputs"]}건',va='center',fontsize=15,color=INK)
fig.suptitle('동일 시나리오 310건 · 경로별 1회',x=.06,y=.98,ha='left',fontsize=21,fontweight='bold',color=INK)
fig.text(.06,.86,'시도 수는 동일. 전달된 산출물 수는 서로 다름.',fontsize=14,color=MUTED)
save(fig,'one-routing-results')
rows=load('one-evaluation-corpus.csv');vals=[int(r['defined_scenarios']) for r in rows]
fig,ax=plt.subplots(figsize=(11.4,5.8));fig.subplots_adjust(left=.25,right=.88,top=.8,bottom=.1)
labels=['공개 서식·서식 함정','사무 자동화 사례','페르소나 과업','확장 사례','별도 지어냄 함정','기타']
ax.barh(range(6),vals,color=[NEW,'#39785c','#5a9277','#81ac94','#a0c0ac','#c1d7c9'],height=.6);ax.set_yticks(range(6),labels,fontsize=15);ax.invert_yaxis();ax.set_xlim(0,1850);ax.set_xticks([0,500,1000,1500]);ax.tick_params(axis='both',length=0,pad=10);ax.grid(axis='x',color='#dce7e1');ax.set_axisbelow(True)
for i,v in enumerate(vals):ax.text(v+22,i,f'{v:,}',va='center',fontsize=15,color=INK)
fig.suptitle('평가 시나리오 구성 · 4,195건',x=.06,y=.98,ha='left',fontsize=21,fontweight='bold',color=INK)
fig.text(.06,.87,'정의된 고유 시나리오 수. 개별 평가 회차의 실행 수와 구분.',fontsize=14,color=MUTED)
save(fig,'one-evaluation-corpus')
rows=load('one-context-evaluation.csv');fig,axes=plt.subplots(1,3,figsize=(12.2,5.2));fig.subplots_adjust(left=.05,right=.98,top=.7,bottom=.15,wspace=.45)
for ax,r,title in zip(axes,rows,['덜기 구간 정답','근거 없는 답','첫 턴 사실 회상']):
    vals=[int(r['before']),int(r['after'])];n=int(r['denominator'])
    ax.bar([0,1],vals,color=[OLD,NEW],width=.5);ax.set_xticks([0,1],['근거 먼저 제거','오래된 이력 먼저'],rotation=18,ha='right',fontsize=12);ax.set_yticks([]);ax.set_ylim(0,n+3);ax.set_title(title,fontsize=17,color=INK,pad=22)
    for i,v in enumerate(vals):ax.text(i,v+.3,f'{v}/{n}',ha='center',fontsize=20,fontweight='bold',color=INK)
fig.suptitle('컨텍스트 제거 순서 비교',x=.05,y=.99,ha='left',fontsize=22,fontweight='bold',color=INK)
fig.text(.05,.86,'합성 대화 · L2 고정 · 동일 토큰 예산',fontsize=15,color=MUTED)
save(fig,'one-context-results')
