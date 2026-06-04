import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#051F20',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        gap: '24px',
      }}
    >
      {/* Animated ring */}
      <div style={{ position: 'relative', width: 80, height: 80 }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#8EB69B',
            borderRightColor: 'rgba(142,182,155,0.3)',
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: 8,
            borderRadius: '50%',
            border: '1px solid transparent',
            borderTopColor: '#DAF1DE',
            borderLeftColor: 'rgba(218,241,222,0.2)',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Playfair Display, serif',
          fontSize: '1.4rem',
          color: '#8EB69B',
          fontWeight: 600,
        }}>
          J
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          color: 'rgba(142,182,155,0.6)',
          textTransform: 'uppercase',
        }}
      >
        Loading Portfolio
      </motion.p>

      {/* Progress bar */}
      <motion.div
        style={{ width: 200, height: 1, background: 'rgba(142,182,155,0.15)', borderRadius: 4 }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          style={{ height: '100%', background: 'linear-gradient(90deg, #235347, #8EB69B)', borderRadius: 4 }}
        />
      </motion.div>
    </motion.div>
  );
}
