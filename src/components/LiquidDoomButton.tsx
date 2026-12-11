import type {ButtonHTMLAttributes, MouseEvent, ReactNode} from 'react';
import {useRef} from 'react';
import {audioEngine} from '../utils/audioEngine';

interface LiquidDoomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  active?: boolean;
}

export function LiquidDoomButton({
  children,
  className = '',
  active = false,
  onClick,
  onMouseEnter,
  onMouseMove,
  type = 'button',
  ...rest
}: LiquidDoomButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--y', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    audioEngine.playHover();
    onMouseEnter?.(e);
  };

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    audioEngine.playClick();
    onClick?.(e);
  };

  return (
    <button
      ref={btnRef}
      type={type}
      data-active={active ? 'true' : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      className={`btn-liquid-doom cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${className}`}
      {...rest}
    >
      <span className="liquid-wave" aria-hidden="true" />
      <span className="liquid-wave liquid-wave-secondary" aria-hidden="true" />
      <span className="btn-liquid-label">{children}</span>
    </button>
  );
}
