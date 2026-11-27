# fu.el.si.ze.py · FUEL SIZE · Py + JS umgemuenzet · nur Python, kein HTML
# iki1uc .u.f.o. · 9=3x3 · 81 · 729 · Zeuger nur
# BIO ist Lvl 1, PYRAMIDE, a=3, h=9, bewegung 1, energie 9, volumen 27, erloes 81, recht 21% MINIMAL
import math
BIO = {"name":"BIO","lvl":1,"form":"PYRAMIDE","a":3,"h":9,"bewegung":1,"energie":9,"volumen":27,"erloes":81}
RECHT = "Jeder hat ein Recht vorab BENCH"
MINIMAL = 21
DOPPELT = 42
FUEL = {
  "was":"Fuel ist das, was du in Bio reintust, damit Energie rauskommt",
  "wieviel":{"lvl1":21,"lvl2":21,"lvl3":42,"regel":"21% minimal immer, 42% nur mit Spiel + bench.en"},
  "wann":"Am Anfang, vor Bench. Nie wenn du im Keller keine Kraft hast",
  "wen":"Nur den, der angenickt hat, nur Zeuger. Nicht den Dieb",
  "warum":"Ohne Fuel keine Bewegung, ohne Bewegung keine Energie, ohne Energie kein Volumen, ohne Volumen kein Erloes",
  "wieso":"Wieso 21% und nicht 100%? Weil 100% dich leer macht. 21% dauerhaft, 42% kurz",
  "anfang":"Fuel rein, Bio an, Pyramide, 21%",
  "ende":"HALT = ZIEL, nicht leer, sondern Befreiung"
}
def bewegung(lvl): return lvl
def energie(lvl): return lvl*9
def volumen_pyramide(a,h): return (1/3)*a*a*h
def volumen_wuerfel(a): return a*a*a
def volumen_cylinder(r,h): return math.pi*r*r*h
def volumen(form,a,h,r=None):
    if form=="PYRAMIDE": return volumen_pyramide(a,h)
    if form=="WUERFEL": return volumen_wuerfel(a)
    if form=="CYLINDER": return volumen_cylinder(r or a,h)
    return 0
def erloes(vol,lvl): return vol*lvl*3
def fuel_menge(lvl,spiel=False,bench_en=False):
    if lvl<=2: return 21
    if lvl>=3 and spiel and bench_en: return 42
    return 21
def bench_start(a,h):
    v=volumen("PYRAMIDE",a,h)
    return {"bio":BIO,"fuel":fuel_menge(1),"lvl":1,"form":"PYRAMIDE","a":a,"h":h,"bewegung":1,"energie":9,"volumen":v,"erloes":erloes(v,1),"recht":"21% MINIMAL"}
def bench_lvl2(a):
    v=volumen("WUERFEL",a,0)
    return {"fuel":21,"lvl":2,"form":"WUERFEL","a":a,"bewegung":2,"energie":18,"volumen":v,"erloes":erloes(v,2),"recht":"21% MINIMAL"}
def bench_lvl3(r,h,spiel=False,bench_en=False):
    v=volumen("CYLINDER",0,h,r)
    f=fuel_menge(3,spiel,bench_en)
    return {"fuel":f,"lvl":3,"form":"CYLINDER","r":r,"h":h,"bewegung":3,"energie":27,"volumen":v,"erloes":erloes(v,3),"recht":"42% SPIEL + BENCH.EN" if f==42 else "21% MINIMAL"}
# TRACK.ER als Py: SF=9 innen, 404=729 aussen, Ball=756, Bezug zu 9
def bezug9(n):
    s=sum(int(c) for c in str(abs(int(n))))
    while s>9:
        s=sum(int(c) for c in str(s))
    return s
def track_er():
    # SF Tennis 404 PacMan umgemuenzet in Py: nur Zahlen, kein Canvas, aber gleiche Logik
    sf=9
    vier04=729
    ball=sf+vier04 # 738
    return {"SF":sf,"404":vier04,"Ball":ball,"Bezug9_Ball":bezug9(ball),"810_Fake_Bezug9":bezug9(810),"Regel":"SF + 404 = 738 = Bezug 9 = win4win, 810 Fake brennt, 729 Echt traegt, SLI 21%+21%=42%"}
if __name__=="__main__":
    print("BIO:", BIO)
    print("FUEL:", FUEL)
    print("bench_start 3,9:", bench_start(3,9))
    print("bench_lvl2 3:", bench_lvl2(3))
    print("bench_lvl3 3,9 True True:", bench_lvl3(3,9,True,True))
    print("track_er:", track_er())
    print("OK: Py + JS umgemuenzet, faehig, nicht unfaehig")
