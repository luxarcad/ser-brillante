import { useCallback, useEffect, useRef, useState } from 'react'

export type AmbientSceneId = 'shore' | 'forest' | 'horizon' | 'cycles'

const scenes: Record<AmbientSceneId, { chords: number[][]; melody: number[] }> = {
  shore: {
    chords: [
      [196, 293.66, 369.99],
      [174.61, 261.63, 329.63],
      [146.83, 220, 293.66],
      [164.81, 246.94, 329.63],
    ],
    melody: [587.33, 493.88, 440, 493.88, 369.99, 440, 493.88, 587.33, 493.88, 440, 369.99, 440],
  },
  forest: {
    chords: [
      [174.61, 261.63, 349.23],
      [146.83, 220, 293.66],
      [130.81, 196, 261.63],
      [164.81, 246.94, 329.63],
    ],
    melody: [523.25, 587.33, 659.25, 587.33, 523.25, 440, 493.88, 523.25, 587.33, 523.25, 440, 392],
  },
  horizon: {
    chords: [
      [164.81, 246.94, 329.63],
      [146.83, 220, 293.66],
      [196, 293.66, 392],
      [174.61, 261.63, 349.23],
    ],
    melody: [659.25, 587.33, 523.25, 493.88, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 493.88],
  },
  cycles: {
    chords: [
      [220, 329.63, 392],
      [196, 293.66, 369.99],
      [174.61, 261.63, 349.23],
      [196, 293.66, 392],
    ],
    melody: [659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 523.25, 493.88, 587.33, 659.25, 783.99],
  },
}

function createSceneBuffer(context: AudioContext, scene: AmbientSceneId) {
  const { chords, melody } = scenes[scene]
  const sampleRate = 22050
  const duration = 24
  const buffer = context.createBuffer(1, sampleRate * duration, sampleRate)
  const samples = buffer.getChannelData(0)
  const beat = 2

  for (let index = 0; index < samples.length; index += 1) {
    const time = index / sampleRate
    const chordPosition = (time % 24) / 6
    const chordIndex = Math.floor(chordPosition)
    const chordProgress = chordPosition - chordIndex
    const nextChord = (chordIndex + 1) % chords.length
    const crossfade = Math.max(0, Math.min(1, (chordProgress - 0.86) / 0.14))
    let pad = 0

    for (let voice = 0; voice < 3; voice += 1) {
      const currentFrequency = chords[chordIndex][voice]
      const nextFrequency = chords[nextChord][voice]
      const currentTone = Math.sin(2 * Math.PI * currentFrequency * time)
      const nextTone = Math.sin(2 * Math.PI * nextFrequency * time)
      const weight = voice === 0 ? 0.105 : voice === 1 ? 0.064 : 0.045
      pad += (currentTone * (1 - crossfade) + nextTone * crossfade) * weight
    }

    const melodyIndex = Math.floor(time / beat) % melody.length
    const noteAge = time % beat
    const attack = Math.min(1, noteAge / 0.05)
    const pluck = Math.sin(2 * Math.PI * melody[melodyIndex] * noteAge) * Math.exp(-2.8 * noteAge) * attack * 0.14
    const shimmer = Math.sin(2 * Math.PI * melody[melodyIndex] * 2.01 * noteAge) * Math.exp(-4.5 * noteAge) * attack * 0.025
    const fadeIn = Math.min(1, time / 0.5)
    const fadeOut = Math.min(1, (duration - time) / 0.5)

    samples[index] = (pad + pluck + shimmer) * fadeIn * fadeOut
  }

  return buffer
}

export function useAmbientMusic() {
  const [playingScene, setPlayingScene] = useState<AmbientSceneId | null>(null)
  const contextRef = useRef<AudioContext | null>(null)
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const sceneRef = useRef<AmbientSceneId | null>(null)
  const buffersRef = useRef<Partial<Record<AmbientSceneId, AudioBuffer>>>({})

  const stopCurrent = useCallback(() => {
    const context = contextRef.current
    const gain = gainRef.current
    const source = sourceRef.current

    if (context && gain && source) {
      gain.gain.cancelScheduledValues(context.currentTime)
      gain.gain.setTargetAtTime(0, context.currentTime, 0.18)
      source.stop(context.currentTime + 0.8)
    }

    sourceRef.current = null
    gainRef.current = null
    sceneRef.current = null
  }, [])

  const toggleScene = useCallback(async (scene: AmbientSceneId) => {
    if (sceneRef.current === scene) {
      stopCurrent()
      setPlayingScene(null)
      return
    }

    stopCurrent()

    const context = contextRef.current ?? new AudioContext()
    contextRef.current = context
    await context.resume()

    const buffer = buffersRef.current[scene] ?? createSceneBuffer(context, scene)
    buffersRef.current[scene] = buffer

    const source = context.createBufferSource()
    const gain = context.createGain()
    source.buffer = buffer
    source.loop = true
    gain.gain.setValueAtTime(0, context.currentTime)
    gain.gain.linearRampToValueAtTime(0.19, context.currentTime + 1.2)
    source.connect(gain)
    gain.connect(context.destination)
    source.start()
    sourceRef.current = source
    gainRef.current = gain
    sceneRef.current = scene
    setPlayingScene(scene)
  }, [stopCurrent])

  useEffect(() => () => {
    sourceRef.current?.stop()
    void contextRef.current?.close()
  }, [])

  return { playingScene, toggleScene }
}
