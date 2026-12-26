# Methodology

Loudness here is an RMS based estimate, not a certified LUFS meter. It is honest about that in the UI. Peak, RMS, crest factor and silence gaps are measured directly from decoded samples with the Web Audio API. Target -14 matches common short video platform normalisation. Silence threshold -45 dB, minimum gap 0.35 seconds. Fork it and tune thresholds for your niche, then share the preset.
