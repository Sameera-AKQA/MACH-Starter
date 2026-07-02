'use client'

/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import clsx from 'clsx'
import { useRef, useState } from 'react'
import YouTube from 'react-youtube'

import { ImageData } from '@repo/core/types'

import Image, { ImageProps } from '@repo/ui/components/atoms/image/Image'

type VideoImageConfig = Partial<ImageProps>

export interface VideoProps {
  /** The URL of the YouTube video to play. */
  videoUrl: string
  /** Optional video component class overrides. */
  className?: string
  thumbnail?: ImageData
  displayDarkPlayIcon?: boolean
  autoPlay?: boolean
  loop?: boolean
  imageConfig?: VideoImageConfig
}

const Video = ({
  videoUrl,
  autoPlay = false,
  loop = false,
  displayDarkPlayIcon = false,
  thumbnail,
  className,
  imageConfig,
}: VideoProps): JSX.Element => {
  const ref = useRef<YouTube>(null)
  const [playing, setPlaying] = useState(autoPlay)

  const play = () => {
    setPlaying(true)

    ref.current?.internalPlayer.playVideo()
  }

  const onReady = () => {
    if (autoPlay) {
      play()
    }
  }

  const onPlay = () => {
    setPlaying(true)
  }

  const onEnd = () => {
    if (loop) {
      ref.current?.internalPlayer.playVideo()
    } else {
      setPlaying(false)
    }
  }

  const videoId = getYoutubeVideoId(videoUrl)

  if (!videoId) {
    console.warn(`Video: ${videoUrl} is not a valid YouTube video URL`)
    return <></>
  }

  const optimizedThumbnail = thumbnail?.url ? thumbnail : getYoutubeThumbnail(videoId)

  const nonInteractive = autoPlay && loop

  return (
    <div className={clsx('relative overflow-hidden', className)}>
      {/* The margin hack used here tricks YouTube into displaying its UI off-screen. 
          It requires that the parent container has `overflow: hidden`. */}
      <div className={clsx('aspect-w-16 aspect-h-9', nonInteractive && '-mx-[200%]')}>
        <YouTube
          ref={ref}
          onReady={onReady}
          onPlay={onPlay}
          onEnd={onEnd}
          loading="lazy"
          videoId={videoId}
          opts={{
            width: '100%',
            height: '100%',
            playerVars: {
              rel: 0,
              modestbranding: 1,
              autoplay: autoPlay ? 1 : 0,
              mute: autoPlay ? 1 : 0,
              controls: nonInteractive ? 0 : 1,
            },
          }}
        />
      </div>
      {optimizedThumbnail && !playing ? (
        <button
          aria-label="Play"
          className={clsx(
            'group pointer-events-none absolute inset-0 transition-opacity ease-in',
            playing ? 'opacity-0 duration-500' : 'opacity-100 transition-none',
          )}
          onClick={play}
        >
          <div className="absolute inset-0 bg-black" />
          <Image
            {...imageConfig}
            {...optimizedThumbnail}
            layout="fill"
            objectFit="cover"
            className="absolute inset-0"
          />
          <div className="pointer-events-auto absolute inset-0 flex items-center justify-center">
            <PlayIcon isDark={displayDarkPlayIcon} />
          </div>
        </button>
      ) : null}
      <OuterMask interactive={!nonInteractive} />
    </div>
  )
}

const youtubeVideoIdRegex =
  /^(?:https?:)?\/\/(?:(?:www.)?youtube\.com\/.*(?:watch|embed|v)(?:\?v=|\/)|youtu\.be\/)([-\w\d]+)(?:$|[&?#].*)/

function getYoutubeVideoId(videoUrl: string): string | undefined {
  const match = videoUrl.match(youtubeVideoIdRegex)
  return match?.[1]
}

function getYoutubeThumbnail(videoId: string): ImageData {
  return {
    url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    alt: '',
    contentType: 'image/jpeg',
  }
}

const PlayIcon = ({ isDark = false }) => {
  return (
    <svg
      className="h-[70px] w-[70px] group-hover:opacity-75 md:h-[90px] md:w-[90px]"
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        opacity="0.9"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M45 90C69.8528 90 90 69.8528 90 45C90 20.1472 69.8528 0 45 0C20.1472 0 0 20.1472 0 45C0 69.8528 20.1472 90 45 90ZM38.3315 30.106C37.0005 29.2503 35.25 30.206 35.25 31.7883V58.2117C35.25 59.794 37.0005 60.7497 38.3315 59.894L58.883 46.6824C60.1076 45.8951 60.1076 44.1049 58.883 43.3176L38.3315 30.106Z"
        fill={isDark ? '#2A3E47' : 'white'}
      />
    </svg>
  )
}

const OuterMask = ({ interactive = true }) => (
  <div className={clsx(interactive && 'pointer-events-none', 'absolute inset-0 border border-white')} />
)

export default Video
