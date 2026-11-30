#!/usr/bin/env python3
"""Tegner oppgavefigurene som mangler i Capquiz-eksporten (plassholderen [BILDE: …]) -> fig/oppg_<id>.png.
Alt leses fra tallene i oppgaveteksten. Figurene viser bare det oppgaven beskriver, ingen løsningshint.
Kjør fra repo-roten: python3 verktoy/matte_figurer.py
"""
import json, re, subprocess, numpy as np, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection
Q = {q['id']: q for q in json.loads(subprocess.check_output(['node','-e',"global.window={};require('./bank.js');console.log(JSON.stringify(window.BANK.questions.filter(q=>/\\[BILDE/.test(q.text||'')).map(q=>({id:q.id,text:q.text}))))"]))}
th = np.linspace(0, 2*np.pi, 60)
def lagre(fig, qid): fig.tight_layout(); fig.savefig(f'fig/oppg_{qid}.png', dpi=150); plt.close(fig); print('  ', qid)
def tall(m): return float(m.replace(',', '.'))
for qid, q in Q.items():
    t = q['text']
    if re.match(r'[or]4q9$', qid):       # F = (a x, -b y)/sqrt(x²+y²)
        m = re.search(r'\{(\d+)\}\\cdot x \\\\ (-?)\{(\d+)\}\\cdot y', t); a, b = tall(m.group(1)), (-1 if m.group(2) else 1)*tall(m.group(3))
        x, y = np.meshgrid(np.linspace(-2,2,17), np.linspace(-2,2,17)); r = np.sqrt(x**2+y**2); r[r==0] = np.nan
        fig, ax = plt.subplots(figsize=(5.2,5)); ax.quiver(x, y, a*x/r, b*y/r, color='#2f6fb5', pivot='mid', scale=25*max(abs(a),abs(b)), width=0.005)
        ax.axhline(0,color='#999',lw=.6); ax.axvline(0,color='#999',lw=.6); ax.set_aspect('equal'); ax.set_xlabel('x'); ax.set_ylabel('y')
        ax.set_title(rf'$\mathbf{{F}} = \frac{{1}}{{\sqrt{{x^2+y^2}}}}({a:g}x,\ {b:g}y)$', fontsize=10); lagre(fig, qid)
    elif re.match(r'[or]5q5$', qid):     # sylinder med radius r og høyde h
        r0 = tall(re.search(r'radius \\\(r= \{([\d.,]+)\}', t).group(1)); h = tall(re.search(r'høyde \\\(h=\{([\d.,]+)\}', t).group(1))
        fig = plt.figure(figsize=(5.2,5)); ax = fig.add_subplot(projection='3d'); T, Z = np.meshgrid(th, np.linspace(0,h,2))
        ax.plot_surface(r0*np.cos(T), r0*np.sin(T), Z, color='#9db8d6', alpha=.45, lw=0); R, T2 = np.meshgrid(np.linspace(0,r0,2), th)
        for z0 in (0, h): ax.plot_surface(R*np.cos(T2), R*np.sin(T2), 0*R+z0, color='#6f93bd', alpha=.45, lw=0); ax.plot(r0*np.cos(th), r0*np.sin(th), z0, color='#2f4f73', lw=1)
        ax.set_xlim(-1.1*r0,1.1*r0); ax.set_ylim(-1.1*r0,1.1*r0); ax.set_zlim(0,h); ax.set_box_aspect((1,1,min(1.2,max(.5,h/(2*r0))))); ax.set_xlabel('x'); ax.set_ylabel('y'); ax.set_zlabel('z')
        ax.set_title(f'Sylinderen S: r = {r0:g}, 0 ≤ z ≤ {h:g}', fontsize=10); lagre(fig, qid)
    elif re.match(r'[or]5q8$', qid):     # øvre halvkule med radius R
        R0 = tall(re.search(r'x\^2\+y\^2\+z\^2=\{([\d.,]+)\}\^2', t).group(1))
        fig = plt.figure(figsize=(5.2,5)); ax = fig.add_subplot(projection='3d'); P, T = np.meshgrid(np.linspace(0,np.pi/2,30), th)
        ax.plot_surface(R0*np.sin(P)*np.cos(T), R0*np.sin(P)*np.sin(T), R0*np.cos(P), color='#9db8d6', alpha=.5, lw=0); ax.plot(R0*np.cos(th), R0*np.sin(th), 0, color='#2f4f73', lw=1)
        ax.set_xlim(-1.05*R0,1.05*R0); ax.set_ylim(-1.05*R0,1.05*R0); ax.set_zlim(0,1.05*R0); ax.set_box_aspect((1,1,.5)); ax.set_xlabel('x'); ax.set_ylabel('y'); ax.set_zlabel('z')
        ax.set_title(f'Flaten T: x² + y² + z² = {R0:g}², z ≥ 0', fontsize=10); lagre(fig, qid)
    elif re.match(r'[or]5q9$', qid):     # boks mellom koordinatplanene og x=a, y=b, z=c
        a, b, c = [tall(re.search(rf'\\\({v}=\{{([\d.,]+)\}}\\\)', t).group(1)) for v in 'xyz']
        fig = plt.figure(figsize=(5.2,5)); ax = fig.add_subplot(projection='3d')
        V = np.array([[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]]); F = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]]
        ax.add_collection3d(Poly3DCollection([V[f] for f in F], facecolor='#9db8d6', edgecolor='#2f4f73', alpha=.35, lw=1))
        ax.set_xlim(0,a); ax.set_ylim(0,b); ax.set_zlim(0,c); ax.set_box_aspect((a,b,c)); ax.set_xlabel('x'); ax.set_ylabel('y'); ax.set_zlabel('z')
        ax.set_title(f'Boksen: 0 ≤ x ≤ {a:g}, 0 ≤ y ≤ {b:g}, 0 ≤ z ≤ {c:g}', fontsize=10); lagre(fig, qid)
    else: print('   ikke tegnet:', qid)
