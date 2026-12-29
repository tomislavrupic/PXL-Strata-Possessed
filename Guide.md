# PXL Strata Possessed 0.3.1

**Possessed Plugins 003 · Pixel Records**

[Watch Drum Press](https://tomislavrupic.github.io/PXL-Strata-Possessed/) · [Install for Mac](https://tomislavrupic.github.io/PXL-Strata-Possessed/#install)

Strata sends audio through an optical compressor, a discrete compressor and a transformer stage. Each compressor has its own IN button and makeup gain. The two needles show how much gain each stage takes away.

## First listen

1. On a mix bus, choose **Silk Bus**. On a drum loop, try **Drum Press**.
2. Switch Discrete out to hear **Optical** on its own. Lower Threshold until the left needle shows about 1 dB of gain reduction on a loud, sustained passage. Listen to the space between hits as you adjust Recovery.
3. Switch in **Discrete**. Set its threshold to catch the peaks. A longer Attack lets more of the initial hit through. A shorter Release lets the gain recover sooner.
4. Select **Iron** and drag the centre glass up to raise Drive. Use **Clean** to hear the compressors alone.
5. Match the processed level to the original with Output, then check Bypass. Watch the output peak as you add gain. Strata has no automatic level matching or output limiter.

## The two compressors

The optical detector follows average energy. Its fixed 2:1 ratio and soft knee bring gain reduction in gradually. A sustained signal takes longer to recover than a brief one. Optical makeup feeds the discrete stage, so raising it can push the second needle further.

The discrete detector follows peaks. Adjust Ratio to set how strongly it reduces signals above Threshold. Attack and Release set how quickly gain changes.

**SC filter** reduces the effect of low frequencies on both detectors without filtering the audio path. **Link** controls how the channels respond. At 100% both channels follow the stronger signal. At 0% each channel responds independently with the same control settings.

## TX-02 transformer

Start with **Iron Only** to compare output colours. **Nickel**, **Iron** and **Steel** apply progressively more excitation and magnetic memory to the TX-02 transformer model. Drive adds up to 20 dB of excitation. **Clean** bypasses the transformer.

Choose 4× or 8× oversampling for the transformer. Both settings report 93 samples of latency. Mix blends the full processed signal with the time-aligned input. Output comes after Mix. Bypass returns the time-aligned input at its original level.

## Read the artwork

- The two small pairs of lamps follow optical and discrete gain reduction.
- The winding inside the central glass glows with the signal and transformer flux. Drag the glass vertically to change Drive.
- Bass opens the copper wings. Higher frequencies move the cables.
- The short lines inside the two meters trace the left and right output waveforms. The needles show gain reduction in dB.

Turn **Motion** off to keep the meters running with the artwork at rest. This switch leaves the sound unchanged.

## Fine adjustments

Drag a control vertically, hold Shift for smaller changes or click its value to type a number. Double-click a dial to restore its default. Use Tab, the arrow keys and Return for keyboard control.

## Format

Apple Silicon · macOS 12 or later · Audio Unit (AUv2) and VST3 effects · mono or stereo

[Pixel Records · Tomislav Rupic](https://tomislav-rupic.com/) · [001 Parallax](https://tomislavrupic.github.io/PXL-Parallax/) · [002 Eclipse](https://tomislavrupic.github.io/PXL-Eclipse/)
