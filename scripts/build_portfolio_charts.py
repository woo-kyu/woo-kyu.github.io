"""Render the dated public evaluation summary. No internal test inputs are published."""
from pathlib import Path
import json
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties, fontManager
ROOT = Path(__file__).resolve().parents[1]
font_path=Path('C:/Windows/Fonts/malgun.ttf')
if font_path.exists():
 fontManager.addfont(str(font_path));font_name=FontProperties(fname=str(font_path)).get_name()
else:font_name='Noto Sans CJK KR'
plt.rcParams.update({'font.family':font_name,'font.size':14,'axes.unicode_minus':False,'svg.fonttype':'path','axes.spines.top':False,'axes.spines.right':False,'axes.spines.left':False,'axes.spines.bottom':False})
data=json.loads((ROOT/'assets/data/project-validation-summary.json').read_text(encoding='utf-8'))['one_chat']
rows=data['categories'];passed=[r['passed'] for r in rows];failed=[r['total']-r['passed'] for r in rows]
fig,ax=plt.subplots(figsize=(11.4,6.0));fig.subplots_adjust(left=.21,right=.88,top=.77,bottom=.13)
y=range(len(rows))
ax.barh(y,passed,color='#216a4d',height=.5,label='통과')
ax.barh(y,failed,left=passed,color='#ced8d2',height=.5,label='미통과')
ax.set_yticks(y,[r['name'] for r in rows],fontsize=16);ax.invert_yaxis();ax.set_xlim(0,23);ax.set_xticks([0,5,10,15,20]);ax.tick_params(axis='both',length=0,pad=10);ax.grid(axis='x',color='#dce7e1');ax.set_axisbelow(True)
for i,r in enumerate(rows):ax.text(r['total']+.35,i,f"{r['passed']} / {r['total']}",va='center',fontsize=16,color='#17382c')
ax.set_xlabel('문항 수 · 오른쪽 숫자는 통과 / 전체',color='#53665d',labelpad=12)
fig.suptitle('일반 질의 80문항 · 통과 67 · 미통과 13',x=.04,y=.98,ha='left',fontsize=22,fontweight='bold',color='#17382c')
fig.text(.04,.87,'2026-11-16 시험 환경의 자동 채점. 기업 문서 20문항 제외.',fontsize=14,color='#53665d')
ax.legend(loc='lower right',frameon=False)
out=ROOT/'assets/images/projects/anexton/one-chat-evaluation'
fig.savefig(out.with_suffix('.svg'),bbox_inches='tight',facecolor='white')
fig.savefig(out.with_suffix('.png'),bbox_inches='tight',facecolor='white',dpi=170)
p=out.with_suffix('.svg');p.write_text('\n'.join(l.rstrip() for l in p.read_text(encoding='utf-8').splitlines())+'\n',encoding='utf-8')
plt.close(fig)
