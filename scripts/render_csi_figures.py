"""Rebuild selected CSI presentation figures: python scripts/render_csi_figures.py.
Requires matplotlib (figure generation only; Quarto uses the checked-in SVGs).
Sources: Capstone Final Review, June 2026, slides 9 and 10.
No composite scores, model weights, or recommendation labels are reproduced.
"""
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
from matplotlib.colors import to_rgb

OUT = Path(__file__).resolve().parents[1] / 'projects/chessboard-sovereign-risk-index/assets'
OUT.mkdir(exist_ok=True)
# Exact categories from slide 9; alphabetical order avoids implying a ranking.
PROFILES = [
    ('Brazil', ['Max', 'Mod', 'Low', 'Low']),
    ('India', ['Mod', 'Mod', 'High', 'Mod']),
    ('Philippines', ['Low', 'Min', 'High', 'Low']),
    ('Singapore', ['Low', 'Mod', 'High', 'High']),
    ('United Arab\nEmirates', ['High', 'Max', 'Low', 'High']),
    ('United States', ['High', 'Max', 'Mod', 'Mod']),
]
INTENSITY = {'Min': .08, 'Low': .17, 'Mod': .30, 'High': .48, 'Max': .66}
plt.rcParams.update({'font.family': 'sans-serif', 'font.sans-serif': ['Arial', 'DejaVu Sans'],
                     'svg.fonttype': 'none', 'svg.hashsalt': 'csi-presentation', 'font.size': 12})

def blend(background, accent, amount):
    return tuple(a*(1-amount)+b*amount for a,b in zip(to_rgb(background),to_rgb(accent)))

for theme in ('light', 'dark'):
    bg, ink, muted, line = ('#fffefa','#111214','#656862','#d9d9d3') if theme=='light' else ('#1a1e21','#f3efe5','#b4bcb7','#414a4e')
    blue, coral = ('#4f8fe8','#ee8a70') if theme=='light' else ('#82b6ff','#ff927c')
    fig, ax = plt.subplots(figsize=(10,6.4), facecolor=bg)
    ax.set_facecolor(bg); ax.set_xlim(-1.7,4); ax.set_ylim(6.5,-1.65); ax.axis('off')
    fig.subplots_adjust(left=.025,right=.985,top=.98,bottom=.035)
    ax.text(-1.6,-1.3,'Six countries. Different sources of strength.',fontsize=21,fontfamily='Georgia',color=ink)
    ax.text(-1.6,-.85,'Qualitative pilot findings · June 2026',fontsize=11,color=muted)
    headers=['Substrate','Compute','Labor\nexposure','Governance']
    for j,label in enumerate(headers):
        ax.text(j+.45,-.25,label,ha='center',va='center',fontsize=11.5,color=coral if j==2 else ink)
    for i,(country,values) in enumerate(PROFILES):
        ax.text(-1.6,i+.5,country,va='center',color=ink,fontsize=12)
        for j,label in enumerate(values):
            color=blend(bg,coral if j==2 else blue,INTENSITY[label])
            ax.add_patch(FancyBboxPatch((j,i+.12),.90,.76,boxstyle='round,pad=0,rounding_size=.07',facecolor=color,linewidth=.7,edgecolor=line))
            ax.text(j+.45,i+.5,label,va='center',ha='center',fontsize=12,color=ink)
    ax.text(-1.6,6.25,'Blue: enabling dimensions   ·   Coral: labor exposure (higher = more exposure)',fontsize=10.5,color=muted)
    fig.savefig(OUT/f'country-profiles-{theme}.svg',metadata={'Date':None,'Description':'Slide 9 qualitative categories. Mod means moderate. Categories are not numeric scores. Countries listed alphabetically.'})
    plt.close(fig)

    fig,ax=plt.subplots(figsize=(9,5.5),facecolor=bg)
    ax.set_facecolor(bg);fig.subplots_adjust(left=.12,right=.94,bottom=.17,top=.72)
    hours=[0,5,10,15,20]; values=[h*186*52/1000 for h in hours]
    ax.plot(hours,values,color=blue,linewidth=2.5,zorder=2)
    ax.scatter(hours,values,s=45,color=blue,zorder=3)
    ax.scatter([10],[96.72],s=115,color=coral,zorder=4)
    ax.plot([10,10],[0,96.72],linestyle=(0,(3,4)),color=muted,linewidth=1)
    ax.annotate('10 hours/week\n$96,720/year',xy=(10,96.72),xytext=(11.2,65),color=ink,fontsize=12)
    ax.set_xlim(0,20);ax.set_ylim(0,205)
    ax.set_xticks(hours);ax.set_yticks([0,50,100,150,200],['$0','$50K','$100K','$150K','$200K'])
    ax.set_xlabel('Analyst hours redirected per week',color=ink,labelpad=12)
    ax.tick_params(colors=muted,length=0,pad=8)
    ax.grid(axis='y',color=line,linewidth=.7)
    ax.set_axisbelow(True)
    for spine in ax.spines.values():spine.set_visible(False)
    fig.text(.12,.91,'What is recovered research time worth?',fontsize=21,fontfamily='Georgia',color=ink)
    fig.text(.12,.84,'Annual capacity value · $186/hour × 52 weeks',fontsize=12,color=muted)
    fig.text(.12,.78,'Highlighted point: final-report assumption. Line: calculated scenarios.',fontsize=10.5,color=muted)
    fig.savefig(OUT/f'capacity-scenarios-{theme}.svg',metadata={'Date':None,'Description':'Calculated scenarios based on slide 10 assumptions, not measured savings. 10 hours per week times 186 dollars per hour times 52 weeks = 96,720 dollars per year.'})
    plt.close(fig)
print('Created four CSI SVG figures.')
