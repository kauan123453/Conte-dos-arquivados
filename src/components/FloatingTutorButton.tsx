import { useEffect, useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';
import tutorIconImg from '../assets/images/tutor_ia_minimal_1798430132323.jpg';

interface FloatingTutorButtonProps {
  onOpen: () => void;
  liftForLessonBar?: boolean;
}

interface SavedPosition {
  x: number;
  y: number;
}

const POSITION_KEY = 'acervo_bncc_tutor_btn_pos_v1';
const EDGE_MARGIN = 12;

function loadSavedPosition(): SavedPosition | null {
  try {
    const raw = localStorage.getItem(POSITION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedPosition>;
    if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
      return { x: parsed.x, y: parsed.y };
    }
    return null;
  } catch {
    return null;
  }
}

function clampToViewport(
  pos: SavedPosition,
  el: HTMLElement | null,
): SavedPosition {
  const width = el?.offsetWidth || 72;
  const height = el?.offsetHeight || 72;
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN);
  return {
    x: Math.min(maxX, Math.max(EDGE_MARGIN, pos.x)),
    y: Math.min(maxY, Math.max(EDGE_MARGIN, pos.y)),
  };
}

export function FloatingTutorButton({
  onOpen,
  liftForLessonBar = false,
}: FloatingTutorButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [customPos, setCustomPos] = useState<SavedPosition | null>(() =>
    loadSavedPosition(),
  );
  const [dragging, setDragging] = useState(false);

  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  // Keep button safely inside viewport when resizing or rotating Android screen
  useEffect(() => {
    const onResize = () => {
      setCustomPos((prev) => {
        if (!prev) return null;
        return clampToViewport(prev, btnRef.current);
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) < 6) return;

    state.moved = true;
    setDragging(true);
    const next = clampToViewport(
      { x: state.originX + dx, y: state.originY + dy },
      btnRef.current,
    );
    setCustomPos(next);
  };

  const finishPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    dragStateRef.current = null;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }

    if (state.moved) {
      setCustomPos((curr) => {
        if (curr) {
          try {
            localStorage.setItem(POSITION_KEY, JSON.stringify(curr));
          } catch {
            // ignore storage quota errors
          }
        }
        return curr;
      });
    } else {
      onOpen();
    }
  };

  const defaultBottomClass = liftForLessonBar
    ? 'bottom-[9.5rem] md:bottom-[6.5rem]'
    : 'bottom-[4.5rem] md:bottom-6';

  return (
    <button
      ref={btnRef}
      type="button"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      style={
        customPos
          ? {
              left: `${customPos.x}px`,
              top: `${customPos.y}px`,
              right: 'auto',
              bottom: 'auto',
            }
          : undefined
      }
      title="Clique para abrir o Tutor IA · Arraste para mover"
      aria-label="Abrir Tutor de IA para tirar dúvidas (arraste para mover)"
      className={`group fixed ${
        customPos ? '' : `${defaultBottomClass} right-3 sm:right-5 md:right-6`
      } z-30 flex items-center gap-2.5 p-1.5 sm:pr-4 rounded-full bg-gradient-to-r from-indigo-800 via-blue-700 to-indigo-700 text-white shadow-[0_10px_28px_rgba(30,64,175,0.4)] ring-1 ring-white/25 touch-none select-none print:hidden ${
        dragging
          ? 'cursor-grabbing scale-105 shadow-[0_16px_40px_rgba(30,64,175,0.58)]'
          : 'cursor-grab hover:shadow-[0_14px_34px_rgba(30,64,175,0.52)] hover:scale-[1.03] transition-[box-shadow,transform] duration-150'
      }`}
    >
      <span className="relative shrink-0 pointer-events-none">
        <img
          src={tutorIconImg}
          alt="Ícone do Tutor IA"
          draggable={false}
          className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border border-white/30"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-indigo-900"
        />
      </span>
      <span className="hidden sm:flex flex-col items-start text-left leading-tight pointer-events-none">
        <span className="text-sm md:text-[15px] font-bold tracking-tight">
          Tutor IA
        </span>
        <span className="text-[11px] font-medium text-blue-100/90">
          Arraste ou clique
        </span>
      </span>
      <GripVertical
        aria-hidden="true"
        className="hidden sm:block w-3.5 h-3.5 text-blue-200/75 group-hover:text-white shrink-0 pointer-events-none -ml-0.5"
      />
    </button>
  );
}
