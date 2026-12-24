# Composes public/voyage/lens.mp4: two slow jellyfish, one far away, and soft prism light.
# Run it inside media/other-backgrounds, which holds the prepared layers:
#   hero.mp4   Pexels 5158731, slowed 2.6 times    comp.mp4   Pexels 26592990, slowed 4.6 times
#   haze48.mp4 node scripts/prism-haze.mjs haze48.mp4    mh.png, mc.png   soft-edged masks
# Usage: zsh ../../scripts/lens-scene.sh [ffmpeg output options] out.mp4
FA="fade=in:0:132,fade=out:1020:132"
AMB="format=gbrp,colorchannelmixer=rr=.78:gg=.53:bb=.29"
/opt/homebrew/bin/ffmpeg -v error -y -i hero.mp4 -i comp.mp4 -i haze48.mp4 -loop 1 -r 24 -i mh.png -loop 1 -r 24 -i mc.png -an -filter_complex "
[3:v]format=gray,split[mh1][mh2];[4:v]format=gray[mc1];
[0:v]format=gray,scale=1040:586,split[h1][h2];
[h1][mh1]blend=all_mode=multiply:shortest=1,gblur=sigma=.7,${AMB},${FA},colorchannelmixer=rr=.72:gg=.72:bb=.72[hero];
[h2][mh2]blend=all_mode=multiply:shortest=1,hflip,scale=640:361,gblur=sigma=7,${AMB},${FA},colorchannelmixer=rr=.40:gg=.40:bb=.40,split[fa][fb];
[fa]trim=start_frame=620,setpts=PTS-STARTPTS[f1];[fb]trim=end_frame=620,setpts=PTS-STARTPTS[f2];[f1][f2]concat=n=2[far];
[1:v]format=gray,scale=620:584[c1];[c1][mc1]blend=all_mode=multiply:shortest=1,scale=520:490,gblur=sigma=6,${AMB},${FA},colorchannelmixer=rr=.50:gg=.50:bb=.50,split[ca][cb];
[ca]trim=start_frame=400,setpts=PTS-STARTPTS[d1];[cb]trim=end_frame=400,setpts=PTS-STARTPTS[d2];[d1][d2]concat=n=2[comp];
[2:v]scale=1600:900,gblur=sigma=8,eq=saturation=.8,format=gbrp,colorchannelmixer=rr=.38:gg=.40:bb=.44[hz];
gradients=s=1600x900:r=24:d=48:type=linear:c0=0x0b1324:c1=0x0b0e1e:x0=800:y0=0:x1=800:y1=900:speed=0.00001,format=gbrp[bg];
color=black:s=1600x900:r=24:d=48,format=gbrp,split=3[k1][k2][k3];
[k1][hero]overlay=x=470:y=190:format=gbrp:shortest=1[p1];[k2][comp]overlay=x=90:y=300:format=gbrp:shortest=1[p2];[k3][far]overlay=x=900:y=20:format=gbrp:shortest=1[p3];
[bg][p3]blend=all_mode=screen[a];[a][p2]blend=all_mode=lighten[b];[b][p1]blend=all_mode=lighten[c];[c][hz]blend=all_mode=screen,noise=alls=2:allf=t,format=yuv420p" "$@"
