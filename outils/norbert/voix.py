import sys, numpy as np, soundfile as sf
from supertonic import TTS
L={"1":"Allez... juste cinq minutes.","2":"Cinq minutes plus tard.","3":"Onze heures quarante-sept ?!","4":"Je suis en retard, je suis en retard !","5":"On est... samedi.","6":"Bonne nuit."}
t=TTS(intra_op_num_threads=2)
for v in sys.argv[1:]:
    st=t.get_voice_style(v)
    for k,x in L.items():
        w,d=t.synthesize(x,st,total_steps=12,speed=1.1,lang="fr")
        w=np.squeeze(w); a=np.where(abs(w)>0.015)[0]; w=w[max(0,a[0]-800):a[-1]+2500]
        sf.write(f"voix/{v}_{k}.wav",w,t.sample_rate)
