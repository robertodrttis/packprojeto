import mascote from '../assets/mascote.png'

interface PicoAvatarProps {
  size?: 'small' | 'medium' | 'large' | 'hero'
  alt?: string
}

const sizeClass = {
  small: 'pico-img--small',
  medium: 'pico-img--medium',
  large: 'pico-img--large',
  hero: 'pico-img--hero',
}

export function PicoAvatar({ size = 'medium', alt = 'Pico, mascote do VIVA!' }: PicoAvatarProps) {
  return <img src={mascote} alt={alt} className={`pico-img ${sizeClass[size]}`} />
}

export { mascote }
