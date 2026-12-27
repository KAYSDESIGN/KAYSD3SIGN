G=$(ffmpeg -hide_banner -i brut.wav -af loudnorm=I=-15:TP=-2:LRA=11:print_format=json -f null - 2>&1 | sed -n 's/.*input_i" : "\(.*\)".*/\1/p'); G=$(python3 -c "print(-15-($G))")
ffmpeg -v error -y -framerate 24 -i images/%04d.jpg -i brut.wav -vf "eq=saturation=1.12:contrast=1.03,format=yuv420p" -af "volume=${G}dB,alimiter=limit=0.75:level=false,aresample=44100" -c:v libx264 -preset fast -crf 17 -c:a aac -b:a 192k -t 13.25 -movflags +faststart norbert.mp4
python3 ../lola/verifie_video.py norbert.mp4 --chute 10.1
