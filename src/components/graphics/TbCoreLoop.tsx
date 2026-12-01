import TasteCircularLoop from './TasteCircularLoop';
import { useProductColorMode } from '../../lib/colorMode';
import { MEASUREMENT_PALETTES_BY_MODE } from '../../constants/colorModes';

interface TbCoreLoopProps {
  activeLevel: number;
  className?: string;
}

export default function TbCoreLoop({ activeLevel, className = '' }: TbCoreLoopProps) {
  const mode = useProductColorMode();
  const SWEET_LOOP = MEASUREMENT_PALETTES_BY_MODE[mode].sweet.loop;
  return (
    <TasteCircularLoop
      activeLevel={activeLevel}
      ariaLabel="TB Core Loop"
      data-name="TB_Core Loop"
      data-node-id="2606:1965"
      className={className}
      glowTransparentColor={SWEET_LOOP.glowTransparentColor}
      nodeColors={SWEET_LOOP.nodeColors}
      ringBaseColor={SWEET_LOOP.ringBaseColor}
      ringBaseColorSoft={SWEET_LOOP.ringBaseColorSoft}
      ringGuideBaseColor={SWEET_LOOP.ringGuideBaseColor}
    />
  );
}
