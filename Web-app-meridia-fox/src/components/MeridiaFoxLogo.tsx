import { motion } from 'framer-motion';

interface Props {
  size?: number;
  spin?: boolean;
  /** seconds per full rotation, default 10 */
  spinDuration?: number;
  style?: React.CSSProperties;
  glow?: boolean;
}

export function MeridiaFoxLogo({ size = 32, spin = false, spinDuration = 10, style, glow = false }: Props) {
  const glowFilter = glow
    ? 'drop-shadow(0 0 18px rgba(0,201,167,0.55)) drop-shadow(0 0 8px rgba(14,165,233,0.35))'
    : undefined;

  return (
    <motion.img
      src="/logo.svg"
      alt="Meridia-Fox"
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        filter: glowFilter,
        ...style,
      }}
      animate={spin ? { rotate: 360 } : undefined}
      transition={
        spin
          ? { repeat: Infinity, duration: spinDuration, ease: 'linear' }
          : undefined
      }
    />
  );
}
