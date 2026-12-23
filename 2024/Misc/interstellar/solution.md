## Interstellar [Medium]
My friend Martin, a radio enthuiast, is on a trip to the moon.

Flag: GCTF{}

The player is given a WAV audio to investigate. The challenge description already mentioned "Martin" and "radio", so it is very obvious that it's related to SSTV. The flag can be obtained after decoding the WAV audio into an image.

```
└─$ sstv -d interstellar.wav -o result.png 
[sstv] Searching for calibration header... Found!    
[sstv] Detected SSTV mode Martin 1
[sstv] Decoding image...                                                                                                        [####################################################################################################] 100%
[sstv] Drawing image data...
[sstv] ...Done!
```