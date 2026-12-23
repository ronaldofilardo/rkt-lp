export function resolveCircularOffset(index: number, activeIndex: number, totalCount: number) {
  let offset = index - activeIndex;
  const half = totalCount / 2;
  if (offset > half) offset -= totalCount;
  if (offset < -half) offset += totalCount;
  return offset;
}

export function buildSlotStyle(offset: number) {
  const distance = Math.abs(offset);
  if (distance === 0) {
    return {
      transform: 'translate(-50%, 0) translateZ(0px) rotateY(0deg) scale(1)',
      opacity: 1,
      zIndex: 30,
      pointerEvents: 'auto' as const,
    };
  }
  if (distance === 1) {
    return {
      transform: `translate(calc(-50% + ${offset * 66}%), 0) translateZ(-120px) rotateY(${offset * -24}deg) scale(0.86)`,
      opacity: 0.72,
      zIndex: 20,
      pointerEvents: 'auto' as const,
    };
  }
  if (distance === 2) {
    return {
      transform: `translate(calc(-50% + ${offset * 52}%), 0) translateZ(-220px) rotateY(${offset * -36}deg) scale(0.72)`,
      opacity: 0.3,
      zIndex: 10,
      pointerEvents: 'auto' as const,
    };
  }
  return {
    transform: `translate(calc(-50% + ${offset > 0 ? 110 : -110}%), 0) translateZ(-280px) rotateY(${offset > 0 ? -42 : 42}deg) scale(0.62)`,
    opacity: 0,
    zIndex: 0,
    pointerEvents: 'none' as const,
  };
}
