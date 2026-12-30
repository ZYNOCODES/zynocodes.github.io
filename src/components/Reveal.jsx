import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];

/** Section headings rise word by word out of a mask. */
export function Heading({ children, as: Tag = 'h2', className = 'h-title', delay = 0 }) {
  return (
    <Tag className={className} aria-label={children}>
      <motion.span aria-hidden initial="hide" whileInView="show" viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ staggerChildren: 0.05, delayChildren: delay }}>
        {children.split(' ').map((w, i) => (
          <span key={i}>
            <span className="-mb-[0.18em] inline-block overflow-clip pb-[0.18em] [overflow-clip-margin:0.06em]">
              <motion.span className="inline-block" variants={{ hide: { y: '112%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}>{w}</motion.span>
            </span>{' '}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Pictures open like a shutter, from the bottom edge up. */
export function Shutter({ children, className = '', delay = 0 }) {
  return (
    <motion.div className={className} initial="shut" whileInView="open" viewport={{ once: true, amount: 0.12 }}>
      {/* The mask sits on the inner element: a masked element never counts as "in view". */}
      <motion.div variants={{ shut: { clipPath: 'inset(100% -80px -80px -80px)', y: 40 }, open: { clipPath: 'inset(-80px -80px -80px -80px)', y: 0 } }} transition={{ duration: 1.1, ease, delay }}>{children}</motion.div>
    </motion.div>
  );
}
